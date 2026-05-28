<?php
// ============================================================
// DRIVEEASY - Auth API
// File: api/auth.php
// Usage:
//   POST api/auth.php?action=signup  { full_name, email, password, phone }
//   POST api/auth.php?action=login   { email, password }
//   POST api/auth.php?action=logout
//   GET  api/auth.php?action=me
//   PUT  api/auth.php?action=update  { full_name, phone, city }
// ============================================================

require_once '../config/db.php';
require_once '../config/helpers.php';

setCors();
if (session_status() === PHP_SESSION_NONE) session_start();

$db     = getDB();
$method = $_SERVER['REQUEST_METHOD'];
$action = clean($_GET['action'] ?? '');

// ---- SIGNUP ----
if ($method === 'POST' && $action === 'signup') {
    $b = body();
    needFields($b, ['full_name','email','password']);

    $name  = clean($b['full_name']);
    $email = strtolower(clean($b['email']));
    $phone = clean($b['phone'] ?? '');
    $pass  = $b['password'];

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) fail('Invalid email address.');
    if (strlen($pass) < 6) fail('Password must be at least 6 characters.');

    $st = $db->prepare('SELECT id FROM users WHERE email = ?');
    $st->bind_param('s', $email);
    $st->execute();
    if ($st->get_result()->num_rows > 0) fail('Email already registered.');
    $st->close();

    $hash = password_hash($pass, PASSWORD_BCRYPT);
    $st   = $db->prepare('INSERT INTO users (full_name, email, phone, password_hash) VALUES (?,?,?,?)');
    $st->bind_param('ssss', $name, $email, $phone, $hash);
    if (!$st->execute()) fail('Could not create account.', 500);
    $uid = $db->insert_id;
    $st->close();

    $_SESSION['user_id'] = $uid;
    ok(['id'=>$uid,'full_name'=>$name,'email'=>$email,'phone'=>$phone,'avatar'=>strtoupper($name[0])], 'Account created!');
}

// ---- LOGIN ----
if ($method === 'POST' && $action === 'login') {
    $b     = body();
    needFields($b, ['email','password']);
    $email = strtolower(clean($b['email']));
    $pass  = $b['password'];

    $st = $db->prepare('SELECT id, full_name, email, phone, city, password_hash FROM users WHERE email = ?');
    $st->bind_param('s', $email);
    $st->execute();
    $row = $st->get_result()->fetch_assoc();
    $st->close();

    if (!$row || !password_verify($pass, $row['password_hash'])) fail('Incorrect email or password.');

    $_SESSION['user_id'] = $row['id'];
    unset($row['password_hash']);
    $row['avatar'] = strtoupper($row['full_name'][0]);
    ok($row, 'Welcome back, ' . $row['full_name'] . '!');
}

// ---- LOGOUT ----
if ($method === 'POST' && $action === 'logout') {
    session_destroy();
    ok([], 'Logged out.');
}

// ---- GET CURRENT USER ----
if ($method === 'GET' && $action === 'me') {
    if (empty($_SESSION['user_id'])) { ok(null, 'not_logged_in'); }
    $uid = (int)$_SESSION['user_id'];
    $st  = $db->prepare('SELECT id, full_name, email, phone, city FROM users WHERE id = ?');
    $st->bind_param('i', $uid);
    $st->execute();
    $row = $st->get_result()->fetch_assoc();
    $st->close();
    if (!$row) { session_destroy(); fail('User not found.', 404); }
    $row['avatar'] = strtoupper($row['full_name'][0]);
    ok($row);
}

// ---- UPDATE PROFILE ----
if ($method === 'PUT' && $action === 'update') {
    $uid  = requireLogin();
    $b    = body();
    $name = clean($b['full_name'] ?? '');
    $phone= clean($b['phone']     ?? '');
    $city = clean($b['city']      ?? '');
    if (!$name) fail('Name cannot be empty.');

    $st = $db->prepare('UPDATE users SET full_name=?, phone=?, city=? WHERE id=?');
    $st->bind_param('sssi', $name, $phone, $city, $uid);
    $st->execute();
    $st->close();
    ok(['id'=>$uid,'full_name'=>$name,'phone'=>$phone,'city'=>$city,'avatar'=>strtoupper($name[0])], 'Profile updated!');
}

fail('Invalid action.', 404);
