<?php
// ============================================================
// DRIVEEASY — Social Login Keys
// File: config/social.php
//
//  ★ THIS IS THE ONLY FILE YOU NEED TO EDIT ★
//
//  Step 1: Get your Google Client ID from:
//          https://console.cloud.google.com
//          → APIs & Services → Credentials → OAuth 2.0 Client IDs
//
//  Step 2: Paste both values below and save this file
//
//  Step 3: Copy the SAME Client ID into js/app.js line that says:
//          const GOOGLE_CLIENT_ID = '...';
//
// ============================================================

define('GOOGLE_CLIENT_ID',     'PASTE_YOUR_GOOGLE_CLIENT_ID_HERE');
define('GOOGLE_CLIENT_SECRET', 'PASTE_YOUR_GOOGLE_CLIENT_SECRET_HERE');

// ---- Facebook (only needed when deploying to a live domain) ----
define('FACEBOOK_APP_ID',     '');
define('FACEBOOK_APP_SECRET', '');

// ---- Apple (only needed with Apple Developer account) ----
define('APPLE_CLIENT_ID', '');
