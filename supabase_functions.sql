-- SQL function to increment college points atomically
-- Run this in your Supabase SQL Editor

CREATE OR REPLACE FUNCTION increment_college_points(college_id INTEGER, points_to_add INTEGER)
RETURNS void AS $$
BEGIN
  UPDATE colleges 
  SET total_points = total_points + points_to_add
  WHERE id = college_id;
END;
$$ LANGUAGE plpgsql;
