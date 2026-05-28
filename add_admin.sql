-- ============================================================
-- DRIVEEASY — Admin Panel Migration
-- Run this in phpMyAdmin AFTER rentkar_db.sql
-- ============================================================

USE rentkar_db;

-- ===================== ADMINS =====================
CREATE TABLE IF NOT EXISTS admins (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  username     VARCHAR(50) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  full_name    VARCHAR(100) NOT NULL,
  role         ENUM('superadmin','manager') DEFAULT 'manager',
  last_login   DATETIME DEFAULT NULL,
  created_at   DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Default admin: username = admin / password = admin123
INSERT IGNORE INTO admins (username, password_hash, full_name, role)
VALUES (
  'admin',
  '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',  -- password: admin123
  'Super Admin',
  'superadmin'
);
