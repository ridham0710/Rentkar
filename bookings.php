<?php
// ============================================================
// DRIVEEASY - Bookings API
// POST ?action=create  — save new booking
// GET  ?action=list    — list user's bookings  
// POST ?action=cancel&id=N — cancel booking
// GET  ?action=test    — verify auth chain
// ============================================================
require_once '../config/db.php';
require_once '../config/helpers.php';

if (session_status() === PHP_SESSION_NONE) session_start();
setCors();

$db     = getDB();
$method = $_SERVER['REQUEST_METHOD'];
$action = clean($_GET['action'] ?? '');

// ── Auth test endpoint ──
if ($method === 'GET' && $action === 'test') {
    $info = [
        'db_connected'   => false,
        'session_uid'    => $_SESSION['user_id'] ?? null,
        'token_header'   => $_SERVER['HTTP_X_SESSION_TOKEN'] ?? null,
        'email_header'   => $_SERVER['HTTP_X_USER_EMAIL']    ?? null,
        'users_count'    => 0,
        'bookings_count' => 0,
        'auth_ok'        => false,
        'resolved_uid'   => 0,
    ];
    $r = $db->query('SELECT COUNT(*) AS c FROM users');
    if ($r) { $info['db_connected'] = true; $info['users_count'] = (int)$r->fetch_assoc()['c']; }
    $r2 = $db->query('SELECT COUNT(*) AS c FROM bookings');
    if ($r2) $info['bookings_count'] = (int)$r2->fetch_assoc()['c'];
    $uid = requireLogin();
    $info['resolved_uid'] = $uid;
    $info['auth_ok']      = $uid > 0;
    ok($info, 'Test complete');
}

// ─────────────────────────────────────────────────────────────
// CREATE BOOKING
// Inserts directly — no FK dependency on vehicles/offices
// ─────────────────────────────────────────────────────────────
if ($method === 'POST' && $action === 'create') {
    $uid = requireLogin();
    if ($uid === 0) fail('Could not identify user. Please sign in again.', 401);

    $b = body();

    // Required field check
    foreach (['date_from','date_to','days','total_amount'] as $f) {
        if (!isset($b[$f]) || $b[$f] === '' || $b[$f] === null) {
            fail("Missing required field: $f");
        }
    }

    // Pull all values from request body
    $df     = clean($b['date_from']);
    $dt     = clean($b['date_to']);
    $tf     = clean($b['time_from']     ?? '10:00');
    $tt     = clean($b['time_to']       ?? '10:00');
    $days   = max(1, (int)($b['days']   ?? 1));
    $base   = (float)($b['base_amount'] ?? 0);
    $tax    = (float)($b['tax_amount']  ?? 0);
    $tot    = (float)($b['total_amount']);
    $pay    = clean($b['payment_method']?? 'Online Payment');
    $lic    = clean($b['license_path']  ?? '');
    $vname  = clean($b['vehicle_name']  ?? '');
    $vemoji = clean($b['vehicle_emoji'] ?? '');
    $uname  = clean($b['user_name']     ?? '');
    $uemail = clean($b['user_email']    ?? '');
    $pname  = clean($b['pickup_name']   ?? '');
    $dname  = clean($b['drop_name']     ?? '');

    // Generate unique booking ref
    do {
        $ref = makeBookingRef();
        $chk = $db->prepare('SELECT id FROM bookings WHERE booking_ref = ?');
        $chk->bind_param('s', $ref); $chk->execute();
        $dup = $chk->get_result()->num_rows > 0;
        $chk->close();
    } while ($dup);

    // INSERT — uses user_id only as FK, no vehicle/office FKs required
    $sql = 'INSERT INTO bookings
              (booking_ref, user_id,
               date_from, date_to, time_from, time_to, days,
               base_amount, tax_amount, total_amount,
               payment_method, license_path,
               vehicle_name, vehicle_emoji,
               user_name, user_email,
               pickup_name, drop_name,
               status, payment_status)
            VALUES
              (?, ?,
               ?, ?, ?, ?, ?,
               ?, ?, ?,
               ?, ?,
               ?, ?,
               ?, ?,
               ?, ?,
               "confirmed", "paid")';

    $st = $db->prepare($sql);
    if (!$st) fail('Prepare failed: ' . $db->error, 500);

    $st->bind_param(
        'sissssidddssssssss',
        $ref, $uid,
        $df, $dt, $tf, $tt, $days,
        $base, $tax, $tot,
        $pay, $lic,
        $vname, $vemoji,
        $uname, $uemail,
        $pname, $dname
    );

    if (!$st->execute()) fail('Insert failed: ' . $st->error, 500);
    $bid = (int)$db->insert_id;
    $st->close();

    // Return the saved booking row
    $row = $db->query("SELECT * FROM bookings WHERE id = $bid")->fetch_assoc();
    if (!$row) $row = [];
    $row['booking_ref'] = $ref;
    $row['pickup_name'] = $pname;
    $row['drop_name']   = $dname;
    $row['vehicle_name']  = $vname;
    $row['vehicle_emoji'] = $vemoji;

    ok($row, 'Booking confirmed! Ref: ' . $ref);
}

// ─────────────────────────────────────────────────────────────
// LIST BOOKINGS
// ─────────────────────────────────────────────────────────────
if ($method === 'GET' && $action === 'list') {
    $uid = requireLogin();
    if ($uid === 0) fail('Not logged in.', 401);

    $rows = $db->query("SELECT * FROM bookings WHERE user_id = $uid ORDER BY created_at DESC");
    $bookings = $rows ? $rows->fetch_all(MYSQLI_ASSOC) : [];
    ok($bookings);
}

// ─────────────────────────────────────────────────────────────
// CANCEL BOOKING
// ─────────────────────────────────────────────────────────────
if ($method === 'POST' && $action === 'cancel') {
    $uid = requireLogin();
    if ($uid === 0) fail('Not logged in.', 401);
    $id  = (int)($_GET['id'] ?? 0);
    if (!$id) fail('Booking ID required.');

    $st = $db->prepare('SELECT id, status FROM bookings WHERE id = ? AND user_id = ?');
    $st->bind_param('ii', $id, $uid); $st->execute();
    $row = $st->get_result()->fetch_assoc(); $st->close();
    if (!$row) fail('Booking not found.', 404);
    if ($row['status'] === 'cancelled') fail('Already cancelled.');

    $st = $db->prepare('UPDATE bookings SET status="cancelled", payment_status="refunded" WHERE id=?');
    $st->bind_param('i', $id); $st->execute(); $st->close();
    ok(['id' => $id], 'Booking cancelled.');
}

fail('Invalid action.', 404);
