<?php
// ============================================================
// DRIVEEASY — License Upload API
// File: api/upload_license.php
//
// Accepts a driving license image/PDF via multipart POST,
// saves it to uploads/licenses/, returns the file path.
//
// Called by the frontend just before confirming payment.
// ============================================================

require_once '../config/db.php';
require_once '../config/helpers.php';

setCors();
if (session_status() === PHP_SESSION_NONE) session_start();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') fail('POST only.', 405);

$userId = requireLogin();
if ($userId === 0) fail('Could not identify user. Please login again.', 401);

// ── Validate the uploaded file ──
if (empty($_FILES['license']) || $_FILES['license']['error'] !== UPLOAD_ERR_OK) {
    $errMap = [
        UPLOAD_ERR_INI_SIZE   => 'File too large (exceeds server limit).',
        UPLOAD_ERR_FORM_SIZE  => 'File too large.',
        UPLOAD_ERR_PARTIAL    => 'File only partially uploaded.',
        UPLOAD_ERR_NO_FILE    => 'No file was uploaded.',
        UPLOAD_ERR_NO_TMP_DIR => 'Server temp folder missing.',
        UPLOAD_ERR_CANT_WRITE => 'Failed to write file to disk.',
    ];
    $code = $_FILES['license']['error'] ?? UPLOAD_ERR_NO_FILE;
    fail($errMap[$code] ?? 'Upload failed.');
}

$file     = $_FILES['license'];
$maxBytes = 5 * 1024 * 1024;   // 5 MB

// Size check
if ($file['size'] > $maxBytes) fail('File must be under 5MB.');

// MIME type check (double-check using finfo, not just the browser-provided type)
$finfo    = new finfo(FILEINFO_MIME_TYPE);
$mimeReal = $finfo->file($file['tmp_name']);
$allowed  = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
if (!in_array($mimeReal, $allowed)) {
    fail('Only JPG, PNG, WEBP or PDF files are accepted.');
}

// ── Build save path ──
$uploadDir = dirname(__DIR__) . '/uploads/licenses/';
if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0755, true);
}

// Unique filename: userId_timestamp_random.ext
$ext      = $mimeReal === 'application/pdf' ? 'pdf' : explode('/', $mimeReal)[1];
$ext      = $ext === 'jpeg' ? 'jpg' : $ext;
$filename = 'lic_' . $userId . '_' . time() . '_' . bin2hex(random_bytes(4)) . '.' . $ext;
$savePath = $uploadDir . $filename;
$webPath  = 'uploads/licenses/' . $filename;   // relative path stored in DB

if (!move_uploaded_file($file['tmp_name'], $savePath)) {
    fail('Could not save file. Check folder permissions.', 500);
}

ok(['path' => $webPath, 'filename' => $filename], 'License uploaded successfully.');
