-- ============================================================
-- Run this in phpMyAdmin IF you already have rentkar_db set up
-- and just need to add the new columns to bookings table.
-- If you are doing a fresh install, use rentkar_db.sql instead.
-- ============================================================
USE rentkar_db;

-- Add extra columns for storing JS-side names (safe to run multiple times)
ALTER TABLE bookings
  ADD COLUMN IF NOT EXISTS vehicle_name  VARCHAR(100) DEFAULT '' AFTER license_path,
  ADD COLUMN IF NOT EXISTS vehicle_emoji VARCHAR(10)  DEFAULT '' AFTER vehicle_name,
  ADD COLUMN IF NOT EXISTS user_name     VARCHAR(100) DEFAULT '' AFTER vehicle_emoji,
  ADD COLUMN IF NOT EXISTS user_email    VARCHAR(150) DEFAULT '' AFTER user_name;

SELECT 'Bookings table updated!' AS status;
DESCRIBE bookings;
