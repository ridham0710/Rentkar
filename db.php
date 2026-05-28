<?php
// ============================================================
// DRIVEEASY - Database Config
// File: config/db.php
// ============================================================
define('DB_HOST', 'localhost');
define('DB_USER', 'root');   // XAMPP default username
define('DB_PASS', '');       // XAMPP default password (empty)
define('DB_NAME', 'rentkar_db');

function getDB() {
    static $conn = null;
    if ($conn === null) {
        $conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
        if ($conn->connect_error) {
            http_response_code(500);
            die(json_encode(['success' => false, 'error' => 'DB connection failed: ' . $conn->connect_error]));
        }
        $conn->set_charset('utf8mb4');
    }
    return $conn;
}
