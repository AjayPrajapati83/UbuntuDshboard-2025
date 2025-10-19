import { create } from 'zustand';
import { supabase } from '../lib/supabase';
import { College } from '../types';
import { calculateEventPoints, getEventById } from '../data/events';

interface CollegeState {
  colleges: College[];
  loading: boolean;
  fetchColleges: () => Promise<void>;
  addPointsToCollege: (collegeId: number, eventId: string, position: 'participant' | '1st' | '2nd' | '3rd', participantCount?: number) => Promise<void>;
  deductPointsFromCollege: (collegeId: number, points: number, reason: string) => Promise<boolean>;
  addCollege: (name: string) => Promise<boolean>;
  deleteCollege: (collegeId: number) => Promise<boolean>;
  getCollegeRankings: () => College[];
  subscribeToChanges: () => void;
}

export const useSupabaseCollegeStore = create<CollegeState>((set, get) => ({
  colleges: [],
  loading: false,

  // Fetch colleges from Supabase
  fetchColleges: async () => {
    set({ loading: true });
    try {
      const { data, error } = await supabase
        .from('colleges')
        .select('*')
        .order('total_points', { ascending: false });

      if (error) throw error;
      
      // Convert to match existing College interface
      const colleges: College[] = data.map(college => ({
        id: college.id.toString(),
        name: college.name,
        totalPoints: college.total_points,
        events: [] // We'll populate this from participations if needed
      }));

      set({ colleges, loading: false });
    } catch (error) {
      console.error('Error fetching colleges:', error);
      set({ loading: false });
    }
  },

  // Add points to college (with real-time updates)
  addPointsToCollege: async (collegeId: number, eventId: string, position: 'participant' | '1st' | '2nd' | '3rd', participantCount = 1) => {
    try {
      const event = getEventById(eventId);
      if (!event) return;

      const pointsPerParticipant = calculateEventPoints(eventId, position);
      const totalPoints = pointsPerParticipant * participantCount;

      // Insert participation record
      const { error: participationError } = await supabase
        .from('participations')
        .insert({
          college_id: collegeId,
          event_id: eventId,
          event_name: event.themedEventName,
          position: position,
          points: totalPoints,
          participant_count: participantCount
        });

      if (participationError) throw participationError;

      // Update college total points
      const { error: updateError } = await supabase.rpc('increment_college_points', {
        college_id: collegeId,
        points_to_add: totalPoints
      });

      if (updateError) {
        // Fallback: manually update if RPC doesn't exist
        const { data: college } = await supabase
          .from('colleges')
          .select('total_points')
          .eq('id', collegeId)
          .single();

        if (college) {
          await supabase
            .from('colleges')
            .update({ total_points: college.total_points + totalPoints })
            .eq('id', collegeId);
        }
      }

      // Refresh colleges data
      await get().fetchColleges();
    } catch (error) {
      console.error('Error adding points:', error);
    }
  },

  // Add new college
  addCollege: async (name: string) => {
    try {
      const { error } = await supabase
        .from('colleges')
        .insert({
          name: name.trim(),
          total_points: 0
        });

      if (error) throw error;

      // Refresh colleges data
      await get().fetchColleges();
      return true;
    } catch (error) {
      console.error('Error adding college:', error);
      return false;
    }
  },

  // Deduct points from college
  deductPointsFromCollege: async (collegeId: number, points: number, reason: string) => {
    try {
      // Get current college points
      const { data: college, error: fetchError } = await supabase
        .from('colleges')
        .select('total_points, name')
        .eq('id', collegeId)
        .single();

      if (fetchError) throw fetchError;

      const newPoints = Math.max(0, college.total_points - points); // Ensure points don't go below 0

      // Update college points
      const { error: updateError } = await supabase
        .from('colleges')
        .update({ total_points: newPoints })
        .eq('id', collegeId);

      if (updateError) throw updateError;

      // Log the deduction in participations table for audit trail
      const { error: logError } = await supabase
        .from('participations')
        .insert({
          college_id: collegeId,
          event_id: 'DEDUCTION',
          event_name: `Point Deduction: ${reason}`,
          position: 'deduction',
          points: -points,
          participant_count: 1
        });

      if (logError) throw logError;

      // Refresh colleges data
      await get().fetchColleges();
      return true;
    } catch (error) {
      console.error('Error deducting points:', error);
      return false;
    }
  },

  // Delete college
  deleteCollege: async (collegeId: number) => {
    try {
      // First delete all participations for this college
      const { error: participationError } = await supabase
        .from('participations')
        .delete()
        .eq('college_id', collegeId);

      if (participationError) throw participationError;

      // Then delete the college
      const { error: collegeError } = await supabase
        .from('colleges')
        .delete()
        .eq('id', collegeId);

      if (collegeError) throw collegeError;

      // Refresh colleges data
      await get().fetchColleges();
      return true;
    } catch (error) {
      console.error('Error deleting college:', error);
      return false;
    }
  },

  // Get college rankings (sorted by points)
  getCollegeRankings: () => {
    const { colleges } = get();
    return [...colleges].sort((a, b) => b.totalPoints - a.totalPoints);
  },

  // Subscribe to real-time changes
  subscribeToChanges: () => {
    // Subscribe to college changes
    supabase
      .channel('colleges_changes')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'colleges' },
        () => {
          // Refresh colleges when any college data changes
          get().fetchColleges();
        }
      )
      .on('postgres_changes',
        { event: '*', schema: 'public', table: 'participations' },
        () => {
          // Refresh colleges when new participations are added
          get().fetchColleges();
        }
      )
      .subscribe();
  }
}));
