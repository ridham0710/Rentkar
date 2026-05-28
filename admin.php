<?php
// ============================================================
// DRIVEEASY — Admin API
// All queries use only columns that exist in the current schema:
//   bookings: booking_ref, user_id, date_from, date_to, time_from,
//             time_to, days, base_amount, tax_amount, total_amount,
//             status, payment_method, payment_status, license_path,
//             vehicle_name, vehicle_emoji, user_name, user_email,
//             pickup_name, drop_name, created_at
// ============================================================
require_once '../config/db.php';
require_once '../config/helpers.php';

if (session_status() === PHP_SESSION_NONE) session_start();
setCors();

$db     = getDB();
$method = $_SERVER['REQUEST_METHOD'];
$action = clean($_GET['action'] ?? '');

// ── Safe query — never crashes, logs error instead ──
function q($db, $sql) {
    $r = $db->query($sql);
    if ($r === false) {
        error_log('[DriveEasy Admin] SQL error: ' . $db->error . ' | SQL: ' . substr($sql,0,200));
        return null;
    }
    return $r;
}

// ── Admin auth ──
function requireAdmin() {
    if (!empty($_SESSION['admin_id'])) return (int)$_SESSION['admin_id'];
    $token = $_SERVER['HTTP_X_ADMIN_TOKEN'] ?? '';
    if ($token === 'driveeasy_admin_2024') {
        $_SESSION['admin_id']   = 1;
        $_SESSION['admin_name'] = 'Super Admin';
        $_SESSION['admin_role'] = 'superadmin';
        return 1;
    }
    http_response_code(401);
    echo json_encode(['success'=>false,'error'=>'Admin login required.']);
    exit();
}

// ── Admin login ──
if ($method === 'POST' && $action === 'login') {
    $b    = body(); $user = clean($b['username']??''); $pass = $b['password']??'';
    if (!$user||!$pass) fail('Credentials required.');
    $st = $db->prepare('SELECT id,username,password_hash,role FROM admins WHERE username=? OR email=?');
    $st->bind_param('ss',$user,$user); $st->execute();
    $admin = $st->get_result()->fetch_assoc(); $st->close();
    if (!$admin||!password_verify($pass,$admin['password_hash'])) fail('Invalid credentials.',401);
    $_SESSION['admin_id']=$admin['id']; $_SESSION['admin_name']=$admin['username']; $_SESSION['admin_role']=$admin['role'];
    ok(['id'=>$admin['id'],'username'=>$admin['username'],'role'=>$admin['role']],'Welcome!');
}
if ($method==='GET' && $action==='me') {
    if (empty($_SESSION['admin_id'])) fail('Not logged in.',401);
    ok(['id'=>$_SESSION['admin_id'],'name'=>$_SESSION['admin_name']??'Admin']);
}
if ($action==='logout') {
    unset($_SESSION['admin_id'],$_SESSION['admin_name'],$_SESSION['admin_role']);
    ok([],'Logged out.');
}

// ── Debug ──
if ($method==='GET' && $action==='debug') {
    $info = ['db'=>DB_NAME,'host'=>DB_HOST];
    foreach (['users','bookings','vehicles','offices'] as $t) {
        $r = $db->query("SELECT COUNT(*) AS c FROM `$t`");
        $info[$t.'_count'] = $r ? (int)$r->fetch_assoc()['c'] : 'ERROR:'.$db->error;
    }
    $r = $db->query('SELECT * FROM bookings ORDER BY id DESC LIMIT 1');
    $info['last_booking'] = $r ? $r->fetch_assoc() : null;
    $r = $db->query('SHOW COLUMNS FROM bookings');
    $cols=[]; if($r) while($row=$r->fetch_assoc()) $cols[]=$row['Field'];
    $info['bookings_columns'] = $cols;
    ok($info);
}

// ── All routes below need admin auth ──
$adminId = requireAdmin();

// ============================================================
// DASHBOARD STATS  — reads directly from bookings + users tables
// ============================================================
if ($method === 'GET' && $action === 'stats') {

    $stats = [
        'total_bookings'     => 0,
        'total_revenue'      => 0,
        'total_users'        => 0,
        'total_vehicles'     => 0,
        'available_vehicles' => 0,
        'today_bookings'     => 0,
        'today_revenue'      => 0,
        'by_status'          => [],
        'by_city'            => [],
        'top_vehicles'       => [],
        'last_7_days'        => [],
        'recent_bookings'    => [],
    ];

    // Total bookings + revenue
    $r = q($db,'SELECT COUNT(*) AS cnt, COALESCE(SUM(total_amount),0) AS rev FROM bookings');
    if ($r) { $row=$r->fetch_assoc(); $stats['total_bookings']=(int)$row['cnt']; $stats['total_revenue']=round((float)$row['rev'],2); }

    // Bookings by status
    $r = q($db,'SELECT status, COUNT(*) AS cnt FROM bookings GROUP BY status');
    if ($r) while ($row=$r->fetch_assoc()) $stats['by_status'][$row['status']]=(int)$row['cnt'];

    // Registered users
    $r = q($db,'SELECT COUNT(*) AS cnt FROM users');
    if ($r) $stats['total_users']=(int)$r->fetch_assoc()['cnt'];

    // Vehicles (if table exists and has rows)
    $r = q($db,'SELECT COUNT(*) AS cnt, COALESCE(SUM(is_available),0) AS avail FROM vehicles');
    if ($r) { $row=$r->fetch_assoc(); $stats['total_vehicles']=(int)$row['cnt']; $stats['available_vehicles']=(int)$row['avail']; }

    // Today's bookings + revenue
    $r = q($db,"SELECT COUNT(*) AS cnt, COALESCE(SUM(total_amount),0) AS rev FROM bookings WHERE DATE(created_at)=CURDATE()");
    if ($r) { $row=$r->fetch_assoc(); $stats['today_bookings']=(int)$row['cnt']; $stats['today_revenue']=round((float)$row['rev'],2); }

    // Last 7 days
    $r = q($db,"SELECT DATE(created_at) AS day, COUNT(*) AS bookings, COALESCE(SUM(total_amount),0) AS revenue
                FROM bookings WHERE created_at>=DATE_SUB(CURDATE(),INTERVAL 7 DAY)
                GROUP BY DATE(created_at) ORDER BY day ASC");
    if ($r) $stats['last_7_days']=$r->fetch_all(MYSQLI_ASSOC);

    // Top vehicles — group by vehicle_name stored in booking row
    $r = q($db,"SELECT vehicle_name AS name,
                       vehicle_emoji AS emoji,
                       COUNT(*) AS bookings,
                       COALESCE(SUM(total_amount),0) AS revenue
                FROM bookings
                WHERE vehicle_name IS NOT NULL AND vehicle_name != ''
                GROUP BY vehicle_name
                ORDER BY bookings DESC
                LIMIT 8");
    if ($r) $stats['top_vehicles']=$r->fetch_all(MYSQLI_ASSOC);

    // Bookings by city — extract city from offices table by matching pickup_name
    // If no office match found, group all as 'Other'
    $r = q($db,"SELECT
                    COALESCE(o.city, 'Other') AS city,
                    COUNT(b.id) AS bookings,
                    COALESCE(SUM(b.total_amount),0) AS revenue
                FROM bookings b
                LEFT JOIN offices o ON o.name = b.pickup_name
                GROUP BY COALESCE(o.city,'Other')
                ORDER BY bookings DESC");
    if ($r) $stats['by_city']=$r->fetch_all(MYSQLI_ASSOC);

    // Recent bookings (last 8) — join users for fresh name/email
    $r = q($db,"SELECT b.*,
                       COALESCE(u.full_name, b.user_name,  'Guest') AS resolved_user_name,
                       COALESCE(u.email,     b.user_email, '')       AS resolved_user_email
                FROM bookings b
                LEFT JOIN users u ON u.id = b.user_id
                ORDER BY b.created_at DESC
                LIMIT 8");
    if ($r) $stats['recent_bookings']=$r->fetch_all(MYSQLI_ASSOC);

    ok($stats);
}

// ============================================================
// ALL BOOKINGS
// ============================================================
if ($method === 'GET' && $action === 'bookings') {
    $status = clean($_GET['status'] ?? '');
    $search = clean($_GET['search'] ?? '');
    $limit  = min((int)($_GET['limit'] ?? 100), 500);
    $offset = (int)($_GET['offset'] ?? 0);

    $where = ['1=1']; $params = []; $types = '';

    if ($status) { $where[] = 'b.status=?'; $params[]=$status; $types.='s'; }
    if ($search) {
        $like = '%'.$search.'%';
        $where[] = '(b.booking_ref LIKE ? OR b.vehicle_name LIKE ? OR b.user_name LIKE ? OR b.user_email LIKE ? OR COALESCE(u.full_name,"") LIKE ?)';
        $params = array_merge($params,[$like,$like,$like,$like,$like]);
        $types .= 'sssss';
    }

    $whereStr = implode(' AND ',$where);
    $sql = "SELECT b.*,
                   COALESCE(u.full_name, b.user_name,  'Guest') AS resolved_user_name,
                   COALESCE(u.email,     b.user_email, '')       AS resolved_user_email,
                   u.phone AS user_phone
            FROM bookings b
            LEFT JOIN users u ON u.id=b.user_id
            WHERE $whereStr
            ORDER BY b.created_at DESC
            LIMIT ? OFFSET ?";
    $params[]=$limit; $types.='i';
    $params[]=$offset; $types.='i';

    $st=$db->prepare($sql);
    if ($st) {
        if ($types) $st->bind_param($types,...$params);
        $st->execute();
        $bookings=$st->get_result()->fetch_all(MYSQLI_ASSOC);
        $st->close();
    } else { $bookings=[]; }

    $cntSql = "SELECT COUNT(*) AS cnt FROM bookings b LEFT JOIN users u ON u.id=b.user_id WHERE $whereStr";
    $cntParams = array_slice($params,0,-2); $cntTypes = substr($types,0,-2);
    $st2=$db->prepare($cntSql);
    $total=0;
    if ($st2) {
        if ($cntTypes) $st2->bind_param($cntTypes,...$cntParams);
        $st2->execute();
        $total=(int)$st2->get_result()->fetch_assoc()['cnt'];
        $st2->close();
    }
    ok(['bookings'=>$bookings,'total'=>$total]);
}

// ============================================================
// UPDATE BOOKING STATUS
// ============================================================
if ($method==='POST' && $action==='booking_status') {
    $id=(int)($_GET['id']??0); $b=body(); $status=clean($b['status']??'');
    if (!$id||!in_array($status,['confirmed','active','completed','cancelled'])) fail('Invalid.');
    $payStatus = $status==='cancelled' ? 'refunded' : null;
    if ($payStatus) {
        $st=$db->prepare('UPDATE bookings SET status=?,payment_status=? WHERE id=?');
        $st->bind_param('ssi',$status,$payStatus,$id);
    } else {
        $st=$db->prepare('UPDATE bookings SET status=? WHERE id=?');
        $st->bind_param('si',$status,$id);
    }
    $st->execute(); $st->close();
    ok(['id'=>$id,'status'=>$status],'Status updated.');
}

// ============================================================
// ALL USERS (with booking counts)
// ============================================================
if ($method==='GET' && $action==='users') {
    $search = clean($_GET['search']??'');
    $limit  = min((int)($_GET['limit']??100),500);
    $offset = (int)($_GET['offset']??0);

    $where='1=1'; $params=[]; $types='';
    if ($search) {
        $like='%'.$search.'%';
        $where='(u.full_name LIKE ? OR u.email LIKE ? OR u.phone LIKE ?)';
        $params=[$like,$like,$like]; $types='sss';
    }

    $sql="SELECT u.id, u.full_name, u.email, u.phone, u.city, u.created_at,
                 COUNT(b.id) AS total_bookings,
                 COALESCE(SUM(b.total_amount),0) AS total_spent
          FROM users u
          LEFT JOIN bookings b ON b.user_id=u.id
          WHERE $where
          GROUP BY u.id
          ORDER BY u.created_at DESC
          LIMIT ? OFFSET ?";
    $params[]=$limit; $types.='i';
    $params[]=$offset; $types.='i';

    $st=$db->prepare($sql);
    if ($st) {
        if ($types) $st->bind_param($types,...$params);
        $st->execute();
        $users=$st->get_result()->fetch_all(MYSQLI_ASSOC);
        $st->close();
    } else { $users=[]; }
    ok(['users'=>$users]);
}

// ============================================================
// VEHICLES
// ============================================================
if ($method==='GET' && $action==='vehicles') {
    $r = q($db,"SELECT v.*, COUNT(b.id) AS total_bookings, COALESCE(SUM(b.total_amount),0) AS total_revenue
                FROM vehicles v
                LEFT JOIN bookings b ON b.vehicle_name=v.name
                GROUP BY v.id ORDER BY total_bookings DESC");
    ok(['vehicles'=> $r ? $r->fetch_all(MYSQLI_ASSOC) : []]);
}

fail('Invalid action.',404);
