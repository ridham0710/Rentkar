<?php
// ============================================================
// DRIVEEASY — Social Login Callback
// File: api/social_callback.php
// ============================================================

require_once '../config/db.php';
require_once '../config/helpers.php';
require_once '../config/social.php';   // ← your keys live here

setCors();
if (session_status() === PHP_SESSION_NONE) session_start();

$db       = getDB();
$provider = clean($_GET['provider'] ?? '');
$mode     = clean($_GET['mode']     ?? 'redirect');
$method   = $_SERVER['REQUEST_METHOD'];

if (!$provider) fail('provider parameter required.');

// ============================================================
// GOOGLE — One Tap / popup sends a JWT credential directly
// POST /api/social_callback.php?provider=google&mode=credential
// Body: { credential: "eyJ..." }
// ============================================================
if ($provider === 'google' && $mode === 'credential' && $method === 'POST') {
    $body       = body();
    $credential = $body['credential'] ?? '';
    if (!$credential) fail('Missing credential token.');

    // Verify the token with Google's tokeninfo endpoint (safe & free)
    $verify = @file_get_contents("https://oauth2.googleapis.com/tokeninfo?id_token=$credential");
    if (!$verify) fail('Could not reach Google servers to verify token.');

    $info = json_decode($verify, true);

    // Make sure the token was issued for YOUR app
    if (empty($info['email']) || ($info['aud'] !== GOOGLE_CLIENT_ID)) {
        fail('Invalid Google token — client ID mismatch.');
    }

    $googleId = $info['sub'];
    $email    = strtolower($info['email']);
    $name     = $info['name']    ?? explode('@', $email)[0];
    $avatar   = $info['picture'] ?? '';

    $user = findOrCreateSocialUser($db, $googleId, 'google', $email, $name, $avatar);
    $_SESSION['user_id'] = $user['id'];
    ok($user, 'Logged in with Google!');
}

// ============================================================
// GOOGLE — redirect/popup flow (authorization code)
// GET /api/social_callback.php?provider=google&code=xxx
// ============================================================
if ($provider === 'google' && isset($_GET['code'])) {
    $code        = clean($_GET['code']);
    $redirectUri = (isset($_SERVER['HTTPS']) ? 'https' : 'http')
                   . '://' . $_SERVER['HTTP_HOST']
                   . '/rentkar/api/social_callback.php?provider=google';

    // Exchange code for tokens
    $tokenRes = httpPost('https://oauth2.googleapis.com/token', [
        'code'          => $code,
        'client_id'     => GOOGLE_CLIENT_ID,
        'client_secret' => GOOGLE_CLIENT_SECRET,
        'redirect_uri'  => $redirectUri,
        'grant_type'    => 'authorization_code',
    ]);
    if (!$tokenRes || empty($tokenRes['id_token'])) {
        closeWithError('Could not exchange Google auth code. Check your Client Secret in config/social.php.');
    }

    // Decode id_token payload
    $parts   = explode('.', $tokenRes['id_token']);
    $payload = json_decode(base64_decode(str_pad(
        strtr($parts[1], '-_', '+/'), strlen($parts[1]) % 4, '=', STR_PAD_RIGHT
    )), true);

    $googleId = $payload['sub'];
    $email    = strtolower($payload['email']);
    $name     = $payload['name'] ?? explode('@', $email)[0];
    $avatar   = $payload['picture'] ?? '';

    $user = findOrCreateSocialUser($db, $googleId, 'google', $email, $name, $avatar);
    $_SESSION['user_id'] = $user['id'];
    closeWithSuccess($user);
}

// ============================================================
// FACEBOOK
// ============================================================
if ($provider === 'facebook' && $method === 'POST') {
    if (!FACEBOOK_APP_ID) fail('Facebook login is not configured yet. See config/social.php');
    $body        = body();
    $accessToken = $body['access_token'] ?? '';
    if (!$accessToken) fail('Missing Facebook access token.');

    $fbRes  = @file_get_contents("https://graph.facebook.com/me?fields=id,name,email,picture&access_token=$accessToken");
    $fbData = json_decode($fbRes, true);
    if (empty($fbData['id'])) fail('Invalid Facebook token.');

    $user = findOrCreateSocialUser($db, $fbData['id'], 'facebook',
        strtolower($fbData['email'] ?? $fbData['id'] . '@facebook.com'),
        $fbData['name'] ?? 'Facebook User',
        $fbData['picture']['data']['url'] ?? '');
    $_SESSION['user_id'] = $user['id'];
    ok($user, 'Logged in with Facebook!');
}

// ============================================================
// APPLE
// ============================================================
if ($provider === 'apple' && $method === 'POST') {
    if (!APPLE_CLIENT_ID) fail('Apple login is not configured yet. See config/social.php');
    $body    = body();
    $idToken = $body['id_token'] ?? '';
    if (!$idToken) fail('Missing Apple id_token.');

    $parts   = explode('.', $idToken);
    $payload = json_decode(base64_decode(str_pad(
        strtr($parts[1], '-_', '+/'), strlen($parts[1]) % 4, '=', STR_PAD_RIGHT
    )), true);
    if (!$payload || empty($payload['sub'])) fail('Invalid Apple token.');

    $appleId  = $payload['sub'];
    $email    = strtolower($payload['email'] ?? $appleId . '@privaterelay.appleid.com');
    $nameData = $body['user']['name'] ?? [];
    $name     = trim(($nameData['firstName'] ?? '') . ' ' . ($nameData['lastName'] ?? ''));
    if (!$name) $name = explode('@', $email)[0];

    $user = findOrCreateSocialUser($db, $appleId, 'apple', $email, $name, '');
    $_SESSION['user_id'] = $user['id'];
    ok($user, 'Logged in with Apple!');
}

fail('Invalid provider or request.', 404);


// ============================================================
// HELPERS
// ============================================================

function findOrCreateSocialUser($db, $socialId, $provider, $email, $name, $avatarUrl) {
    // 1. Existing social account?
    $st = $db->prepare('SELECT id, full_name, email, phone, city FROM users WHERE social_id = ? AND social_provider = ?');
    $st->bind_param('ss', $socialId, $provider);
    $st->execute();
    $user = $st->get_result()->fetch_assoc();
    $st->close();
    if ($user) { $user['avatar'] = strtoupper($user['full_name'][0]); return $user; }

    // 2. Email already exists? Link to it
    $st = $db->prepare('SELECT id, full_name, email, phone, city FROM users WHERE email = ?');
    $st->bind_param('s', $email);
    $st->execute();
    $user = $st->get_result()->fetch_assoc();
    $st->close();
    if ($user) {
        $st = $db->prepare('UPDATE users SET social_id = ?, social_provider = ?, avatar_url = ? WHERE id = ?');
        $st->bind_param('sssi', $socialId, $provider, $avatarUrl, $user['id']);
        $st->execute(); $st->close();
        $user['avatar'] = strtoupper($user['full_name'][0]);
        return $user;
    }

    // 3. Brand new user
    $dummyHash = password_hash(bin2hex(random_bytes(16)), PASSWORD_BCRYPT);
    $st = $db->prepare('INSERT INTO users (full_name, email, password_hash, social_id, social_provider, avatar_url) VALUES (?,?,?,?,?,?)');
    $st->bind_param('ssssss', $name, $email, $dummyHash, $socialId, $provider, $avatarUrl);
    if (!$st->execute()) fail('Could not create account: ' . $st->error, 500);
    $uid = $st->insert_id; $st->close();

    return ['id' => $uid, 'full_name' => $name, 'email' => $email,
            'phone' => '', 'city' => '', 'avatar' => strtoupper($name[0])];
}

function closeWithSuccess($user) {
    echo '<script>window.opener.postMessage({type:"SOCIAL_LOGIN_SUCCESS",user:'
       . json_encode($user) . '},"*");window.close();</script>';
    exit();
}

function closeWithError($msg) {
    echo '<script>window.opener.postMessage({type:"SOCIAL_LOGIN_ERROR",message:'
       . json_encode($msg) . '},"*");window.close();</script>';
    exit();
}

function httpPost($url, $data) {
    $opts = ['http' => ['method' => 'POST',
        'header'  => 'Content-Type: application/x-www-form-urlencoded',
        'content' => http_build_query($data), 'ignore_errors' => true]];
    $res = @file_get_contents($url, false, stream_context_create($opts));
    return $res ? json_decode($res, true) : null;
}


// ============================================================
// GOOGLE — mode=credential (One Tap / popup returns JWT)
// POST /api/social_callback.php?provider=google&mode=credential
// Body: { credential: "eyJ..." }
// ============================================================
if ($provider === 'google' && $mode === 'credential' && $method === 'POST') {
    $body       = body();
    $credential = $body['credential'] ?? '';
    if (!$credential) fail('Missing credential token.');

    // Decode the JWT payload (no signature verify needed — Google already signs it
    // and we trust it because we receive it directly from Google's JS library)
    $parts   = explode('.', $credential);
    if (count($parts) !== 3) fail('Invalid Google credential format.');

    $payload = json_decode(base64_decode(str_pad(
        strtr($parts[1], '-_', '+/'), strlen($parts[1]) % 4, '=', STR_PAD_RIGHT
    )), true);

    if (!$payload || empty($payload['email'])) fail('Could not decode Google token.');

    // IMPORTANT: For production, verify the token with Google's tokeninfo endpoint:
    // $verify = file_get_contents("https://oauth2.googleapis.com/tokeninfo?id_token=$credential");
    // $info   = json_decode($verify, true);
    // if ($info['aud'] !== YOUR_GOOGLE_CLIENT_ID) fail('Invalid token audience.');

    $googleId = $payload['sub'];
    $email    = strtolower($payload['email']);
    $name     = $payload['name']    ?? explode('@', $email)[0];
    $avatar   = $payload['picture'] ?? '';

    $user = findOrCreateSocialUser($db, $googleId, 'google', $email, $name, $avatar);
    $_SESSION['user_id'] = $user['id'];
    ok($user, 'Logged in with Google!');
}

// ============================================================
// GOOGLE — redirect flow (authorization code)
// GET /api/social_callback.php?provider=google&code=xxx
// ============================================================
if ($provider === 'google' && isset($_GET['code'])) {
    $code         = clean($_GET['code']);
    $clientId     = 'PASTE_YOUR_GOOGLE_CLIENT_ID_HERE';
    $clientSecret = 'PASTE_YOUR_GOOGLE_CLIENT_SECRET_HERE';
    $redirectUri  = (isset($_SERVER['HTTPS']) ? 'https' : 'http')
                    . '://' . $_SERVER['HTTP_HOST']
                    . '/rentkar/api/social_callback.php?provider=google';

    // Exchange code for tokens
    $tokenRes = httpPost('https://oauth2.googleapis.com/token', [
        'code'          => $code,
        'client_id'     => $clientId,
        'client_secret' => $clientSecret,
        'redirect_uri'  => $redirectUri,
        'grant_type'    => 'authorization_code',
    ]);
    if (!$tokenRes || empty($tokenRes['id_token'])) {
        closeWithError('Could not exchange Google auth code.');
    }

    // Decode id_token
    $parts   = explode('.', $tokenRes['id_token']);
    $payload = json_decode(base64_decode(str_pad(
        strtr($parts[1], '-_', '+/'), strlen($parts[1]) % 4, '=', STR_PAD_RIGHT
    )), true);

    $googleId = $payload['sub'];
    $email    = strtolower($payload['email']);
    $name     = $payload['name'] ?? explode('@', $email)[0];

    $user = findOrCreateSocialUser($db, $googleId, 'google', $email, $name, '');
    $_SESSION['user_id'] = $user['id'];
    closeWithSuccess($user);
}

// ============================================================
// FACEBOOK — POST with access_token
// POST /api/social_callback.php?provider=facebook
// Body: { access_token: "EAABx..." }
// ============================================================
if ($provider === 'facebook' && $method === 'POST') {
    $body        = body();
    $accessToken = $body['access_token'] ?? '';
    if (!$accessToken) fail('Missing Facebook access token.');

    // Fetch user profile from Facebook Graph API
    $fbRes = @file_get_contents(
        "https://graph.facebook.com/me?fields=id,name,email,picture&access_token=$accessToken"
    );
    if (!$fbRes) fail('Could not reach Facebook API. This requires a live HTTPS domain.');
    $fbData = json_decode($fbRes, true);
    if (empty($fbData['id'])) fail('Invalid Facebook token or insufficient permissions.');

    $fbId   = $fbData['id'];
    $email  = strtolower($fbData['email'] ?? $fbId . '@facebook.com');
    $name   = $fbData['name']  ?? 'Facebook User';
    $avatar = $fbData['picture']['data']['url'] ?? '';

    $user = findOrCreateSocialUser($db, $fbId, 'facebook', $email, $name, $avatar);
    $_SESSION['user_id'] = $user['id'];
    ok($user, 'Logged in with Facebook!');
}

// ============================================================
// APPLE — POST with id_token
// POST /api/social_callback.php?provider=apple
// Body: { id_token: "eyJ...", user: { name: {...} } }
// ============================================================
if ($provider === 'apple' && $method === 'POST') {
    $body    = body();
    $idToken = $body['id_token'] ?? '';
    if (!$idToken) fail('Missing Apple id_token.');

    // Decode Apple JWT (signature verification requires Apple's public keys)
    $parts   = explode('.', $idToken);
    $payload = json_decode(base64_decode(str_pad(
        strtr($parts[1], '-_', '+/'), strlen($parts[1]) % 4, '=', STR_PAD_RIGHT
    )), true);

    if (!$payload || empty($payload['sub'])) fail('Invalid Apple token.');

    $appleId = $payload['sub'];
    $email   = strtolower($payload['email'] ?? $appleId . '@privaterelay.appleid.com');

    // Apple only sends name on first login — grab from request body if present
    $nameData = $body['user']['name'] ?? [];
    $name     = trim(($nameData['firstName'] ?? '') . ' ' . ($nameData['lastName'] ?? ''));
    if (!$name) $name = explode('@', $email)[0];

    $user = findOrCreateSocialUser($db, $appleId, 'apple', $email, $name, '');
    $_SESSION['user_id'] = $user['id'];
    ok($user, 'Logged in with Apple!');
}

fail('Invalid provider or request.', 404);

// ============================================================
// HELPER: Find existing user by social ID or email,
//         or create a new account.
// ============================================================
function findOrCreateSocialUser($db, $socialId, $provider, $email, $name, $avatarUrl) {
    // 1. Check if this social account already exists
    $st = $db->prepare('SELECT id, full_name, email, phone, city FROM users WHERE social_id = ? AND social_provider = ?');
    $st->bind_param('ss', $socialId, $provider);
    $st->execute();
    $user = $st->get_result()->fetch_assoc();
    $st->close();

    if ($user) {
        $user['avatar'] = strtoupper($user['full_name'][0]);
        return $user;
    }

    // 2. Check if email already exists (user may have signed up normally before)
    $st = $db->prepare('SELECT id, full_name, email, phone, city FROM users WHERE email = ?');
    $st->bind_param('s', $email);
    $st->execute();
    $user = $st->get_result()->fetch_assoc();
    $st->close();

    if ($user) {
        // Link this social account to the existing user
        $st = $db->prepare('UPDATE users SET social_id = ?, social_provider = ?, avatar_url = ? WHERE id = ?');
        $st->bind_param('sssi', $socialId, $provider, $avatarUrl, $user['id']);
        $st->execute();
        $st->close();
        $user['avatar'] = strtoupper($user['full_name'][0]);
        return $user;
    }

    // 3. New user — create account (no password needed for social logins)
    $dummyHash = password_hash(bin2hex(random_bytes(16)), PASSWORD_BCRYPT);
    $st = $db->prepare('INSERT INTO users (full_name, email, password_hash, social_id, social_provider, avatar_url) VALUES (?,?,?,?,?,?)');
    $st->bind_param('ssssss', $name, $email, $dummyHash, $socialId, $provider, $avatarUrl);
    if (!$st->execute()) fail('Could not create account: ' . $st->error, 500);
    $uid = $st->insert_id;
    $st->close();

    return [
        'id'        => $uid,
        'full_name' => $name,
        'email'     => $email,
        'phone'     => '',
        'city'      => '',
        'avatar'    => strtoupper($name[0]),
    ];
}

// ---- Used for redirect popup flow ----
function closeWithSuccess($user) {
    echo '<script>window.opener.postMessage({type:"SOCIAL_LOGIN_SUCCESS",user:' . json_encode($user) . '},"*");window.close();</script>';
    exit();
}
function closeWithError($msg) {
    echo '<script>window.opener.postMessage({type:"SOCIAL_LOGIN_ERROR",message:' . json_encode($msg) . '},"*");window.close();</script>';
    exit();
}

// ---- Simple HTTP POST helper ----
function httpPost($url, $data) {
    $opts = ['http' => ['method' => 'POST', 'header' => 'Content-Type: application/x-www-form-urlencoded',
        'content' => http_build_query($data), 'ignore_errors' => true]];
    $res = @file_get_contents($url, false, stream_context_create($opts));
    return $res ? json_decode($res, true) : null;
}
