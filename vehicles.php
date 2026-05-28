<?php
// ============================================================
// DRIVEEASY - Vehicles API
// File: api/vehicles.php
// Usage:
//   GET api/vehicles.php              → all vehicles
//   GET api/vehicles.php?id=5         → single vehicle with reviews
//   GET api/vehicles.php?city=Mumbai  → filter by city
//   GET api/vehicles.php?type=SUV     → filter by type
//   GET api/vehicles.php?brand=BMW    → filter by brand
//   (filters can be combined: ?city=Goa&type=Bike)
// ============================================================

require_once '../config/db.php';
require_once '../config/helpers.php';

setCors();
$db = getDB();

if ($_SERVER['REQUEST_METHOD'] !== 'GET') fail('GET only.', 405);

$id = isset($_GET['id']) ? (int)$_GET['id'] : null;

// ---- Single vehicle + reviews ----
if ($id) {
    $st = $db->prepare('SELECT * FROM vehicles WHERE id = ? AND is_available = 1');
    $st->bind_param('i', $id);
    $st->execute();
    $v = $st->get_result()->fetch_assoc();
    $st->close();
    if (!$v) fail('Vehicle not found.', 404);

    $v['images'] = $v['images'] ? json_decode($v['images'], true) : [];

    $st = $db->prepare('
        SELECT r.rating, r.comment, r.created_at, u.full_name
        FROM   reviews r JOIN users u ON u.id = r.user_id
        WHERE  r.vehicle_id = ?
        ORDER  BY r.created_at DESC LIMIT 10');
    $st->bind_param('i', $id);
    $st->execute();
    $v['reviews'] = $st->get_result()->fetch_all(MYSQLI_ASSOC);
    $st->close();
    ok($v);
}

// ---- Filtered list ----
$city  = clean($_GET['city']  ?? '');
$type  = clean($_GET['type']  ?? '');
$brand = clean($_GET['brand'] ?? '');

$sql = 'SELECT * FROM vehicles WHERE is_available = 1';
$params = []; $types = '';

if ($city)  { $sql .= ' AND city = ?';  $params[] = $city;  $types .= 's'; }
if ($type)  { $sql .= ' AND type = ?';  $params[] = $type;  $types .= 's'; }
if ($brand) { $sql .= ' AND brand = ?'; $params[] = $brand; $types .= 's'; }
$sql .= ' ORDER BY rating DESC';

$st = $db->prepare($sql);
if ($params) $st->bind_param($types, ...$params);
$st->execute();
$vehicles = $st->get_result()->fetch_all(MYSQLI_ASSOC);
$st->close();

foreach ($vehicles as &$v) {
    $v['images'] = $v['images'] ? json_decode($v['images'], true) : [];
}

ok($vehicles);
