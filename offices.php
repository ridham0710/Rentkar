<?php
// ============================================================
// DRIVEEASY - Offices API
// File: api/offices.php
// Usage:
//   GET api/offices.php?city=Mumbai
// ============================================================

require_once '../config/db.php';
require_once '../config/helpers.php';

setCors();
$db = getDB();

if ($_SERVER['REQUEST_METHOD'] !== 'GET') fail('GET only.', 405);

$city = clean($_GET['city'] ?? '');
if (!$city) fail('city parameter is required.');

$st = $db->prepare('SELECT * FROM offices WHERE city = ? AND is_active = 1 ORDER BY name');
$st->bind_param('s', $city);
$st->execute();
$offices = $st->get_result()->fetch_all(MYSQLI_ASSOC);
$st->close();

ok($offices);
