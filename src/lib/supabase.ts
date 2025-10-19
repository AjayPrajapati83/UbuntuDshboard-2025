import { createClient } from '@supabase/supabase-js';

// Replace these with your actual Supabase credentials from Settings → API
const supabaseUrl = 'https://hjopbhtifwooqdqniojj.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhqb3BiaHRpZndvb3FkcW5pb2pqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA4MTI2NjgsImV4cCI6MjA3NjM4ODY2OH0.TT-yTMr5gbQwCSV5ZR4lqMdAY6Fax-VktseK_UyC1KI';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types for our database
export interface College {
  id: number;
  name: string;
  total_points: number;
  created_at: string;
}

export interface Participation {
  id: number;
  college_id: number;
  event_id: string;
  event_name: string;
  position: string;
  points: number;
  participant_count: number;
  created_at: string;
}
