-- ============================================================
-- DRIVEEASY — Complete Database Setup
-- Run in phpMyAdmin: localhost/phpmyadmin → SQL → Paste → Go
-- ============================================================

CREATE DATABASE IF NOT EXISTS rentkar_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE rentkar_db;

-- Drop existing tables cleanly
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS bookings;
DROP TABLE IF EXISTS vehicles;
DROP TABLE IF EXISTS offices;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS admins;
SET FOREIGN_KEY_CHECKS = 1;

-- ── USERS ──────────────────────────────────────────────────
CREATE TABLE users (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  full_name     VARCHAR(100) NOT NULL,
  email         VARCHAR(150) UNIQUE NOT NULL,
  phone         VARCHAR(20)  DEFAULT '',
  city          VARCHAR(50)  DEFAULT '',
  password_hash VARCHAR(255) NOT NULL,
  created_at    DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ── OFFICES ────────────────────────────────────────────────
CREATE TABLE offices (
  id        INT AUTO_INCREMENT PRIMARY KEY,
  name      VARCHAR(100) NOT NULL,
  city      VARCHAR(50)  NOT NULL,
  address   TEXT         NOT NULL,
  timing    VARCHAR(50)  DEFAULT '6 AM - 11 PM',
  parking   VARCHAR(30)  DEFAULT 'Available',
  area      VARCHAR(50)  DEFAULT '',
  is_active TINYINT(1)   DEFAULT 1
) ENGINE=InnoDB;

-- ── VEHICLES ───────────────────────────────────────────────
CREATE TABLE vehicles (
  id           INT PRIMARY KEY,
  name         VARCHAR(100) NOT NULL,
  brand        VARCHAR(50)  NOT NULL,
  type         VARCHAR(30)  NOT NULL,
  emoji        VARCHAR(10)  DEFAULT '',
  price        DECIMAL(10,2) NOT NULL,
  rating       DECIMAL(2,1)  DEFAULT 4.5,
  city         VARCHAR(50)   NOT NULL,
  fuel         VARCHAR(30)   DEFAULT '',
  transmission VARCHAR(20)   DEFAULT '',
  seats        INT           DEFAULT 5,
  is_available TINYINT(1)    DEFAULT 1,
  created_at   DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ── BOOKINGS ───────────────────────────────────────────────
-- NOTE: NO FK constraints on vehicle_id/office_ids intentionally
--       so bookings always save even if vehicle/office tables differ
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

-- ── ADMINS ─────────────────────────────────────────────────
CREATE TABLE admins (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  username      VARCHAR(50)  UNIQUE NOT NULL,
  email         VARCHAR(150) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role          VARCHAR(30)  DEFAULT 'admin',
  created_at    DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Default admin: username=admin / password=admin123
INSERT INTO admins (username, email, password_hash, role) VALUES
('admin','admin@driveeasy.com','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi','superadmin');

-- ── SEED OFFICES (matching CITY_OFFICES in app.js) ─────────
INSERT INTO offices (name, city, address, timing, parking, area) VALUES
('Koramangala Hub',   'Bangalore','80 Feet Rd, Koramangala 4th Block, Bangalore 560034','6 AM - 11 PM','Available','Central'),
('Indiranagar Branch','Bangalore','100 Feet Rd, Indiranagar, Bangalore 560038','7 AM - 10 PM','Available','East'),
('Whitefield Office', 'Bangalore','ITPL Main Rd, Whitefield, Bangalore 560066','6 AM - 11 PM','Available','East Suburbs'),
('Electronic City',   'Bangalore','Phase 1, Electronic City, Bangalore 560100','24 Hours','Available','South'),
('Hebbal Express',    'Bangalore','Bellary Rd, Hebbal, Bangalore 560024','6 AM - 11 PM','Limited','North'),
('Marathahalli Point','Bangalore','Outer Ring Rd, Marathahalli, Bangalore 560037','7 AM - 10 PM','Available','East'),
('Jayanagar Centre',  'Bangalore','11th Main, Jayanagar 4th Block, Bangalore 560041','8 AM - 9 PM','Available','South'),
('Airport Express',   'Bangalore','NH 44, Devanahalli, Bangalore 562110','24 Hours','Large Lot','Airport'),
('Andheri West Hub',  'Mumbai','Veera Desai Rd, Andheri West, Mumbai 400053','6 AM - 11 PM','Available','West Suburbs'),
('Bandra Branch',     'Mumbai','Hill Rd, Bandra West, Mumbai 400050','7 AM - 10 PM','Limited','Central West'),
('Lower Parel Office','Mumbai','Senapati Bapat Marg, Lower Parel, Mumbai 400013','6 AM - 11 PM','Available','Central'),
('Powai Centre',      'Mumbai','Hiranandani Gardens, Powai, Mumbai 400076','24 Hours','Available','East Suburbs'),
('Thane Express',     'Mumbai','Ghodbunder Rd, Thane West 400607','6 AM - 11 PM','Large Lot','Thane'),
('Navi Mumbai Hub',   'Mumbai','Sector 17, Vashi, Navi Mumbai 400703','7 AM - 11 PM','Available','Navi Mumbai'),
('Dadar Station Point','Mumbai','Dr Babasaheb Ambedkar Rd, Dadar, Mumbai 400014','6 AM - 10 PM','Limited','Central'),
('Airport Terminal',  'Mumbai','CSI Airport, Santacruz East, Mumbai 400099','24 Hours','Large Lot','Airport'),
('Connaught Place Hub','Delhi','Block A, Connaught Place, New Delhi 110001','6 AM - 11 PM','Limited','Central'),
('Dwarka Sector 10',  'Delhi','Sector 10, Dwarka, New Delhi 110075','24 Hours','Available','West'),
('Noida Sector 18',   'Delhi','Atta Market, Sector 18, Noida 201301','7 AM - 11 PM','Available','Noida'),
('Gurgaon Cyber Hub', 'Delhi','DLF Cyber City, Gurugram 122002','6 AM - 11 PM','Available','Gurugram'),
('Lajpat Nagar',      'Delhi','Central Market, Lajpat Nagar, Delhi 110024','7 AM - 10 PM','Limited','South'),
('IGI Airport Express','Delhi','Terminal 3, IGI Airport, New Delhi 110037','24 Hours','Large Lot','Airport'),
('Hitech City Hub',   'Hyderabad','Madhapur, Hitech City, Hyderabad 500081','6 AM - 11 PM','Available','West'),
('Banjara Hills',     'Hyderabad','Road No 12, Banjara Hills, Hyderabad 500034','7 AM - 10 PM','Available','Central'),
('Jubilee Hills',     'Hyderabad','Road No 36, Jubilee Hills, Hyderabad 500033','8 AM - 10 PM','Available','Central West'),
('Secunderabad',      'Hyderabad','MG Rd, Secunderabad 500003','6 AM - 11 PM','Available','North'),
('Airport Branch',    'Hyderabad','Rajiv Gandhi Intl Airport, Shamshabad 501218','24 Hours','Large Lot','Airport'),
('T Nagar Hub',       'Chennai','Pondy Bazaar, T Nagar, Chennai 600017','7 AM - 11 PM','Limited','Central'),
('OMR IT Corridor',   'Chennai','Sholinganallur, OMR, Chennai 600119','6 AM - 11 PM','Available','South'),
('Anna Nagar Branch', 'Chennai','2nd Ave, Anna Nagar, Chennai 600040','7 AM - 10 PM','Available','North West'),
('Airport Express',   'Chennai','Chennai International Airport, Tirusulam 600016','24 Hours','Large Lot','Airport'),
('Koregaon Park Hub', 'Pune','North Main Rd, Koregaon Park, Pune 411001','7 AM - 11 PM','Available','East'),
('Hinjewadi IT Park', 'Pune','Phase 1, Hinjewadi, Pune 411057','6 AM - 11 PM','Available','West'),
('Airport Branch',    'Pune','Pune Airport, Lohegaon, Pune 411032','24 Hours','Large Lot','Airport'),
('Panaji Central',    'Goa','Altinho, Panaji, Goa 403001','7 AM - 10 PM','Available','Capital'),
('Calangute Beach',   'Goa','Calangute - Baga Rd, North Goa 403516','8 AM - 10 PM','Available','North Beach'),
('Airport Express',   'Goa','Dabolim Airport, Goa 403801','24 Hours','Large Lot','Airport'),
('MI Road Hub',       'Jaipur','MI Road, Jaipur 302001','7 AM - 10 PM','Available','Central'),
('Malviya Nagar',     'Jaipur','Malviya Nagar, Jaipur 302017','7 AM - 10 PM','Available','South'),
('Airport Branch',    'Jaipur','Jaipur International Airport, Sanganer 302011','24 Hours','Large Lot','Airport');

SELECT 'Setup complete!' AS result;
SELECT COUNT(*) AS total_offices FROM offices;
