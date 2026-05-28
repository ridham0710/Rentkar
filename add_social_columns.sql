-- ============================================================
-- DRIVEEASY — Social Login Migration
-- File: sql/add_social_columns.sql
--
-- Run this in phpMyAdmin IF you already ran rentkar_db.sql before.
-- (If you're setting up fresh, skip this — rentkar_db.sql already includes these columns.)
--
-- How to run:
--   1. Open http://localhost/phpmyadmin
--   2. Click on "rentkar_db" in the left panel
--   3. Click the "SQL" tab
--   4. Paste everything below → Click "Go"
-- ============================================================

USE rentkar_db;

ALTER TABLE users
  ADD COLUMN IF NOT EXISTS social_id       VARCHAR(100)                      DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS social_provider ENUM('google','facebook','apple') DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS avatar_url      VARCHAR(500)                      DEFAULT NULL;

-- ── License column (add if upgrading existing DB) ──
ALTER TABLE bookings
  ADD COLUMN IF NOT EXISTS license_path VARCHAR(500) DEFAULT NULL;
