import React, { useState } from 'react';
import { Award, Plus, CheckCircle, AlertCircle } from 'lucide-react';
import { events, getEventById, calculateEventPoints } from '../../data/events';
import { useSupabaseCollegeStore } from '../../store/supabaseCollegeStore';
import { cn } from '../../utils/cn';

export const PointsAwardForm: React.FC = () => {
  const [selectedEventId, setSelectedEventId] = useState('');
  const [selectedCollegeId, setSelectedCollegeId] = useState('');
  const [position, setPosition] = useState<'participant' | '1st' | '2nd' | '3rd'>('participant');
  const [participantCount, setParticipantCount] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const { colleges, addPointsToCollege, fetchColleges } = useSupabaseCollegeStore();

  // Fetch colleges on component mount
  React.useEffect(() => {
    fetchColleges();
  }, [fetchColleges]);
  const selectedEvent = getEventById(selectedEventId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedEventId || !selectedCollegeId) {
      setNotification({ type: 'error', message: 'Please select both event and college' });
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Award points for each participant (only multiply for participants, not winners)
      const count = position === 'participant' ? participantCount : 1;
      await addPointsToCollege(Number(selectedCollegeId), selectedEventId, position, count);
      
      const pointsPerParticipant = calculateEventPoints(selectedEventId, position);
      const totalPoints = pointsPerParticipant * count;
      const college = colleges.find(c => c.id === selectedCollegeId);
      const event = getEventById(selectedEventId);
      
      setNotification({
        type: 'success',
        message: `Successfully awarded ${totalPoints} points to ${college?.name} for ${event?.themedEventName} (${count === 1 ? '1' : count} ${position}${count > 1 ? 's' : ''})`
      });
      
      // Reset form
      setSelectedEventId('');
      setSelectedCollegeId('');
      setPosition('participant');
      setParticipantCount(1);
      
    } catch (error) {
      setNotification({ type: 'error', message: 'Failed to award points. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Auto-hide notification after 5 seconds
  React.useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const getPositionPoints = () => {
    if (!selectedEvent) return 0;
    const pointsPerParticipant = calculateEventPoints(selectedEventId, position);
    // Only multiply by participantCount for participants, winners are always 1
    const count = position === 'participant' ? participantCount : 1;
    return pointsPerParticipant * count;
  };

  return (
    <div className="glass-card rounded-xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-ubuntu-500 rounded-lg flex items-center justify-center">
          <Award className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-800">Award Points</h2>
          <p className="text-sm text-gray-600">Assign points to colleges for event participation</p>
        </div>
      </div>

      {/* Notification */}
      {notification && (
        <div className={cn(
          "mb-6 p-4 rounded-lg flex items-center gap-3",
          notification.type === 'success' 
            ? "bg-green-50 border border-green-200 text-green-800"
            : "bg-red-50 border border-red-200 text-red-800"
        )}>
          {notification.type === 'success' ? (
            <CheckCircle className="w-5 h-5 flex-shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
          )}
          <p className="text-sm">{notification.message}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Event Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Event
          </label>
          <select
            value={selectedEventId}
            onChange={(e) => setSelectedEventId(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ubuntu-500 focus:border-transparent transition-colors bg-white"
            required
          >
            <option value="">Choose an event...</option>
            {events.map((event) => (
              <option key={event.id} value={event.id}>
                {event.themedEventName} ({event.eventType} - Day {event.day})
              </option>
            ))}
          </select>
          
          {selectedEvent && (
            <div className="mt-3 p-3 bg-gray-50 rounded-lg">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Category:</span>
                  <span className="ml-2 text-gray-600">{selectedEvent.category}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Type:</span>
                  <span className={cn(
                    "ml-2 px-2 py-1 rounded text-xs font-medium",
                    selectedEvent.eventType === 'Flagship' && "bg-ubuntu-100 text-ubuntu-700",
                    selectedEvent.eventType === 'Large' && "bg-cosmic-100 text-cosmic-700",
                    selectedEvent.eventType === 'Small' && "bg-purple-100 text-purple-700"
                  )}>
                    {selectedEvent.eventType}
                  </span>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Solo:</span>
                  <span className="ml-2 text-gray-600">{selectedEvent.solo === 'NA' ? 'N/A' : selectedEvent.solo}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Group:</span>
                  <span className="ml-2 text-gray-600">{selectedEvent.group === 'NA' ? 'N/A' : selectedEvent.group}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* College Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select College
          </label>
          <select
            value={selectedCollegeId}
            onChange={(e) => setSelectedCollegeId(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ubuntu-500 focus:border-transparent transition-colors bg-white"
            required
          >
            <option value="">Choose a college...</option>
            {colleges.map((college) => (
              <option key={college.id} value={college.id}>
                {college.name} (Current: {college.totalPoints} pts)
              </option>
            ))}
          </select>
        </div>

        {/* Position Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Position/Achievement
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { value: 'participant', label: 'Participant', color: 'bg-gray-100 text-gray-700' },
              { value: '1st', label: '1st Place', color: 'bg-yellow-100 text-yellow-800' },
              { value: '2nd', label: '2nd Place', color: 'bg-gray-100 text-gray-700' },
              { value: '3rd', label: '3rd Place', color: 'bg-orange-100 text-orange-700' },
            ].map((pos) => (
              <button
                key={pos.value}
                type="button"
                onClick={() => {
                  setPosition(pos.value as any);
                  // Reset participant count to 1 when switching away from participant
                  if (pos.value !== 'participant') {
                    setParticipantCount(1);
                  }
                }}
                className={cn(
                  "px-4 py-3 rounded-lg font-medium transition-all duration-200 hover-lift border-2",
                  position === pos.value
                    ? "border-ubuntu-500 bg-ubuntu-50 text-ubuntu-700 shadow-lg"
                    : `border-gray-200 ${pos.color} hover:border-gray-300`
                )}
              >
                {pos.label}
              </button>
            ))}
          </div>
        </div>

        {/* Participant Count Selection - Only for Participants */}
        {position === 'participant' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Number of Participants
            </label>
            <select
              value={participantCount}
              onChange={(e) => setParticipantCount(Number(e.target.value))}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ubuntu-500 focus:border-transparent transition-colors bg-white"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((count) => (
                <option key={count} value={count}>
                  {count} participant{count > 1 ? 's' : ''}
                </option>
              ))}
            </select>
            <p className="text-xs text-gray-500 mt-1">
              Select how many students from this college participated in the event
            </p>
          </div>
        )}

        {/* Points Preview */}
        {selectedEvent && (
          <div className="bg-gradient-to-r from-ubuntu-50 to-cosmic-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-700">Points to be awarded:</p>
                <p className="text-xs text-gray-500">
                  {position === 'participant' 
                    ? `${participantCount} participant${participantCount > 1 ? 's' : ''}`
                    : `1 ${position} place`
                  } in {selectedEvent.eventType} event
                </p>
                {position === 'participant' && participantCount > 1 && (
                  <p className="text-xs text-gray-400 mt-1">
                    {calculateEventPoints(selectedEventId, position)} pts × {participantCount} participants
                  </p>
                )}
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-ubuntu-600">{getPositionPoints()}</p>
                <p className="text-xs text-gray-500">total points</p>
              </div>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting || !selectedEventId || !selectedCollegeId}
          className={cn(
            "w-full cosmic-gradient text-white py-3 px-4 rounded-lg font-medium transition-all duration-300",
            "hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]",
            "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100",
            "flex items-center justify-center gap-2"
          )}
        >
          {isSubmitting ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <Plus className="w-5 h-5" />
              Award Points
            </>
          )}
        </button>
      </form>
    </div>
  );
};
