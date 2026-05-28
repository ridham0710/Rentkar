<?php
// ============================================================
// DRIVEEASY - Helper Functions
// File: config/helpers.php
// ============================================================

function setCors() {
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if (preg_match('#^https?://(localhost|127\.0\.0\.1)(:\d+)?$#', $origin)) {
        header("Access-Control-Allow-Origin: $origin");
    } else {
        header('Access-Control-Allow-Origin: *');
    }
    header('Content-Type: application/json; charset=utf-8');
    header('Access-Control-Allow-Credentials: true');
    header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, X-Session-Token, X-User-Email');
    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(200); exit(); }
}

function ok($data = [], $msg = 'OK') {
    echo json_encode(['success' => true, 'message' => $msg, 'data' => $data]);
    exit();
}

function fail($msg = 'Error', $code = 400) {
    http_response_code($code);
    echo json_encode(['success' => false, 'error' => $msg]);
    exit();
}

function body() {
    return json_decode(file_get_contents('php://input'), true) ?? [];
}

function clean($s) {
    return htmlspecialchars(strip_tags(trim($s ?? '')));
}

function needFields($data, $fields) {
    foreach ($fields as $f) {
        if (!isset($data[$f]) || $data[$f] === '' || $data[$f] === null) {
            fail("Missing required field: $f");
        }
    }
}

function makeBookingRef() {
    return 'DE' . strtoupper(substr(md5(uniqid(rand(), true)), 0, 8));
}

function requireLogin() {
    if (session_status() === PHP_SESSION_NONE) session_start();

    // 1. Cookie session
    if (!empty($_SESSION['user_id'])) {
        return (int)$_SESSION['user_id'];
    }

    require_once __DIR__ . '/db.php';
    $db = getDB();

    // 2. X-Session-Token header (DB user ID in localStorage)
    $token = $_SERVER['HTTP_X_SESSION_TOKEN'] ?? '';
    if ($token && is_numeric($token) && (int)$token > 0) {
        $uid = (int)$token;
        $st = $db->prepare('SELECT id FROM users WHERE id = ?');
        $st->bind_param('i', $uid);
        $st->execute();
        $row = $st->get_result()->fetch_assoc();
        $st->close();
        if ($row) {
            $_SESSION['user_id'] = $uid;
            return $uid;
        }
    }

    // 3. X-User-Email header — find or auto-create the user
    $email = strtolower(trim($_SERVER['HTTP_X_USER_EMAIL'] ?? ''));
    if ($email && filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $st = $db->prepare('SELECT id FROM users WHERE email = ?');
        $st->bind_param('s', $email);
        $st->execute();
        $row = $st->get_result()->fetch_assoc();
        $st->close();
        if ($row) {
            $_SESSION['user_id'] = (int)$row['id'];
            return (int)$row['id'];
        }
        // Auto-create user from email
        $name  = ucfirst(explode('@', $email)[0]);
        $hash  = password_hash(bin2hex(random_bytes(8)), PASSWORD_BCRYPT);
        $phone = '';
        $st = $db->prepare('INSERT INTO users (full_name, email, phone, password_hash) VALUES (?,?,?,?)');
        $st->bind_param('ssss', $name, $email, $phone, $hash);
        $st->execute();
        $uid = (int)$db->insert_id;
        $st->close();
        if ($uid > 0) {
            $_SESSION['user_id'] = $uid;
            return $uid;
        }
    }

    // Nothing worked — return 0 so bookings.php can decide what to do
    return 0;
}

