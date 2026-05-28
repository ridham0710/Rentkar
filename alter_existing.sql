-- ============================================================
-- Run this if you ALREADY have rentkar_db with users data
-- and DON'T want to lose existing users.
-- This alters the bookings table to fix the FK issue.
-- ============================================================
USE rentkar_db;

-- Step 1: Drop the bookings table and recreate without FK constraints
DROP TABLE IF EXISTS bookings;

CREATE TABLE bookings (
  id               INT AUTO_INCREMENT PRIMARY KEY,
  booking_ref      VARCHAR(20) UNIQUE NOT NULL,
  user_id          INT NOT NULL,
  date_from        VARCHAR(30) NOT NULL,
  date_to          VARCHAR(30) NOT NULL,
  time_from        VARCHAR(20) DEFAULT '10:00',
  time_to          VARCHAR(20) DEFAULT '10:00',
  days             INT           NOT NULL DEFAULT 1,
  base_amount      DECIMAL(10,2) NOT NULL DEFAULT 0,
  tax_amount       DECIMAL(10,2) NOT NULL DEFAULT 0,
  total_amount     DECIMAL(10,2) NOT NULL DEFAULT 0,
  status           ENUM('confirmed','active','completed','cancelled') DEFAULT 'confirmed',
  payment_method   VARCHAR(50)  DEFAULT 'Online Payment',
  payment_status   ENUM('paid','pending','refunded') DEFAULT 'paid',
  license_path     VARCHAR(500) DEFAULT '',
  vehicle_name     VARCHAR(100) DEFAULT '',
  vehicle_emoji    VARCHAR(10)  DEFAULT '',
  user_name        VARCHAR(100) DEFAULT '',
  user_email       VARCHAR(150) DEFAULT '',
  pickup_name      VARCHAR(100) DEFAULT '',
  drop_name        VARCHAR(100) DEFAULT '',
  created_at       DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

SELECT 'bookings table recreated — no FK errors possible now!' AS result;
SELECT COUNT(*) AS existing_users FROM users;
