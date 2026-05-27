<?php
/* ═══════════════════════════════════════════════════════════════
   Pinder – api.php 
   made by chadi mohamed
═══════════════════════════════════════════════════════════════ */
declare(strict_types=1);
session_start();

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }

/* ─── DB ───────────────────────────────────────────────────── */
function db_connect(): PDO {
    // SQLite (file-based, no setup needed)
    $path = __DIR__ . '/data/pawhome.sqlite';
    $dir  = dirname($path);
    if (!is_dir($dir)) mkdir($dir, 0755, true);
    $pdo = new PDO("sqlite:$path");
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
    $pdo->exec('PRAGMA foreign_keys = ON');


    db_create_tables($pdo);
    db_seed($pdo);
    return $pdo;
}

function db_create_tables(PDO $pdo): void {
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS users (
            id            INTEGER PRIMARY KEY AUTOINCREMENT,
            name          TEXT NOT NULL,
            email         TEXT NOT NULL UNIQUE,
            password_hash TEXT NOT NULL,
            phone         TEXT DEFAULT '',
            city          TEXT DEFAULT '',
            role          TEXT DEFAULT 'user',
            created_at    TEXT DEFAULT (date('now'))
        );

        CREATE TABLE IF NOT EXISTS animals (
            id             INTEGER PRIMARY KEY AUTOINCREMENT,
            name           TEXT NOT NULL,
            type           TEXT NOT NULL,
            breed          TEXT NOT NULL,
            gender         TEXT DEFAULT 'Unknown',
            age            INTEGER DEFAULT 0,
            color          TEXT DEFAULT '',
            weight         REAL DEFAULT 0,
            vaccinated     INTEGER DEFAULT 0,
            health         TEXT DEFAULT 'Good',
            behavior       TEXT DEFAULT 'Calm',
            good_with_kids INTEGER DEFAULT 0,
            city           TEXT NOT NULL,
            owner_name     TEXT DEFAULT '',
            owner_phone    TEXT DEFAULT '',
            owner_email    TEXT DEFAULT '',
            description    TEXT DEFAULT '',
            photo_url      TEXT DEFAULT '',
            emoji          TEXT DEFAULT '🐾',
            featured       INTEGER DEFAULT 0,
            likes          TEXT DEFAULT '[]',
            dislikes       TEXT DEFAULT '[]',
            created_at     TEXT DEFAULT (date('now'))
        );

        CREATE TABLE IF NOT EXISTS adoption_requests (
            id         INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            animal_id  INTEGER NOT NULL REFERENCES animals(id) ON DELETE CASCADE,
            message    TEXT NOT NULL,
            status     TEXT DEFAULT 'pending',
            created_at TEXT DEFAULT (date('now'))
        );

        CREATE TABLE IF NOT EXISTS donations (
            id         INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            amount     REAL NOT NULL,
            message    TEXT DEFAULT '',
            created_at TEXT DEFAULT (date('now'))
        );
    ");
}

function db_seed(PDO $pdo): void {
    // Only seed if tables are empty
    $count = $pdo->query("SELECT COUNT(*) FROM users")->fetchColumn();
    if ($count > 0) return;

    // Admin user
    $pdo->prepare("INSERT INTO users (name,email,password_hash,phone,city,role) VALUES (?,?,?,?,?,?)")
        ->execute(['Admin','admin@pawhome.dz',password_hash('admin123',PASSWORD_DEFAULT),'+213 555 0000','Sétif','admin']);

    // Sample animals
    $animals = [
        ['Luna','Cat','Persian','Female',2,'White',3.5,1,'Excellent','Calm',1,'Algiers','Fatima B.','+213 555 0101','fatima@email.com','Luna is a gentle, affectionate Persian who loves quiet afternoons.','','🐱',1,'["Sunny windowsills","Gentle pets","Wet food"]','["Loud noises","Other pets"]'],
        ['Rex','Dog','German Shepherd','Male',4,'Brown & Black',32,1,'Good','Playful',1,'Oran','Karim M.','+213 555 0202','karim@email.com','Rex is a loyal, energetic German Shepherd who was a family dog for 4 years.','','🐕',1,'["Fetch","Long walks","Swimming"]','["Being left alone","Thunder"]'],
        ['Kiwi','Bird','Budgerigar','Male',1,'Green & Yellow',0.03,0,'Excellent','Playful',1,'Constantine','Sara H.','+213 555 0303','sara@email.com','Kiwi is a cheerful little budgie who sings all day.','','🦜',1,'["Singing","Mirrors","New toys"]','["Drafty rooms","Darkness"]'],
        ['Bruno','Dog','Golden Retriever','Male',3,'Golden',28,1,'Excellent','Playful',1,'Sétif','Ahmed T.','+213 555 0505','ahmed@email.com','Bruno is pure sunshine — a happy, friendly Golden who loves everyone.','','🐶',1,'["Playing fetch","Cuddles","Water"]','["Being ignored"]'],
        ['Pebble','Rabbit','Holland Lop','Female',1,'White & Brown',1.8,0,'Good','Calm',1,'Annaba','Lena S.','+213 555 0606','lena@email.com','Pebble is an adorable lop-eared rabbit with the softest fur.','','🐰',0,'["Fresh hay","Gentle pets","Greens"]','["Being carried","Cold floors"]'],
    ];

    $stmt = $pdo->prepare("INSERT INTO animals
        (name,type,breed,gender,age,color,weight,vaccinated,health,behavior,good_with_kids,
         city,owner_name,owner_phone,owner_email,description,photo_url,emoji,featured,likes,dislikes)
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)");
    foreach ($animals as $a) $stmt->execute($a);
}

/* ─── Helpers ───────────────────────────────────────────────── */
function body(): array {
    return json_decode(file_get_contents('php://input'), true) ?? [];
}
function ok(mixed $data = null, string $msg = 'ok'): never {
    echo json_encode(['status'=>'ok','message'=>$msg,'data'=>$data]);
    exit;
}
function fail(string $msg, int $code = 400): never {
    http_response_code($code);
    echo json_encode(['status'=>'error','message'=>$msg]);
    exit;
}
function is_admin(): bool { return ($_SESSION['user']['role'] ?? '') === 'admin'; }
function is_auth():  bool { return isset($_SESSION['user']); }
function req_admin(): void { if (!is_admin()) fail('Admin access required.', 403); }
function req_auth():  void { if (!is_auth())  fail('Login required.', 401); }

function row_to_animal(array $r): array {
    $r['vaccinated']    = (bool)$r['vaccinated'];
    $r['good_with_kids']= (bool)$r['good_with_kids'];
    $r['featured']      = (bool)$r['featured'];
    $r['likes']         = json_decode($r['likes']   ?? '[]', true) ?: [];
    $r['dislikes']      = json_decode($r['dislikes'] ?? '[]', true) ?: [];
    // camelCase aliases for frontend compatibility
    $r['goodWithKids']  = $r['good_with_kids'];
    $r['photoUrl']      = $r['photo_url'];
    $r['ownerName']     = $r['owner_name'];
    $r['ownerPhone']    = $r['owner_phone'];
    $r['ownerEmail']    = $r['owner_email'];
    $r['createdAt']     = $r['created_at'];
    return $r;
}

/* ─── Router ────────────────────────────────────────────────── */
$action = $_GET['action'] ?? '';
$body   = ($_SERVER['REQUEST_METHOD'] === 'POST') ? body() : [];
$pdo    = db_connect();

switch ($action) {

/* ══════════════ ANIMALS ══════════════ */
case 'get_animals':
    $where  = [];
    $params = [];
    if (!empty($_GET['type']))   { $where[] = 'type = ?';          $params[] = $_GET['type'];   }
    if (!empty($_GET['city']))   { $where[] = 'city = ?';          $params[] = $_GET['city'];   }
    if (!empty($_GET['gender'])) { $where[] = 'gender = ?';        $params[] = $_GET['gender']; }
    if (!empty($_GET['search'])) {
        $where[]  = '(name LIKE ? OR breed LIKE ?)';
        $s = '%'.$_GET['search'].'%';
        $params[] = $s; $params[] = $s;
    }
    $sql  = 'SELECT * FROM animals' . ($where ? ' WHERE '.implode(' AND ',$where) : '') . ' ORDER BY featured DESC, created_at DESC';
    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    ok(array_map('row_to_animal', $stmt->fetchAll()));

case 'get_animal':
    $id = (int)($_GET['id'] ?? 0);
    if (!$id) fail('ID required.');
    $r = $pdo->prepare('SELECT * FROM animals WHERE id=?');
    $r->execute([$id]);
    $row = $r->fetch();
    if (!$row) fail('Animal not found.', 404);
    ok(row_to_animal($row));

case 'get_featured':
    $rows = $pdo->query('SELECT * FROM animals WHERE featured=1 ORDER BY created_at DESC')->fetchAll();
    ok(array_map('row_to_animal', $rows));

case 'get_cities':
    $rows = $pdo->query('SELECT DISTINCT city FROM animals ORDER BY city')->fetchAll(PDO::FETCH_COLUMN);
    ok($rows);

case 'add_animal':
    req_admin();
    $name = trim($body['name'] ?? '');
    $breed= trim($body['breed']?? '');
    $city = trim($body['city'] ?? '');
    $age  = (int)($body['age'] ?? 0);
    $type = $body['type'] ?? 'Cat';
    if (!$name||!$breed||!$city||!$age) fail('name, breed, city, age are required.');
    $emojiMap = ['Cat'=>'🐱','Dog'=>'🐶','Bird'=>'🦜','Rabbit'=>'🐰'];
    $stmt = $pdo->prepare("INSERT INTO animals
        (name,type,breed,gender,age,color,weight,vaccinated,health,behavior,good_with_kids,
         city,owner_name,owner_phone,owner_email,description,photo_url,emoji,featured,likes,dislikes)
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)");
    $stmt->execute([
        $name, $type, $breed,
        $body['gender']??'Unknown', $age,
        $body['color']??'', (float)($body['weight']??0),
        (int)($body['vaccinated']??0), $body['health']??'Good',
        $body['behavior']??'Calm', (int)($body['goodWithKids']??0),
        $city, $body['ownerName']??'', $body['ownerPhone']??'', $body['ownerEmail']??'',
        $body['description']??'', $body['photoUrl']??'',
        $emojiMap[$type]??'🐾', (int)($body['featured']??0),
        json_encode($body['likes']??[]), json_encode($body['dislikes']??[]),
    ]);
    $new = $pdo->query('SELECT * FROM animals WHERE id='.$pdo->lastInsertId())->fetch();
    ok(row_to_animal($new), 'Animal added.');

case 'update_animal':
    req_admin();
    $id = (int)($body['id']??0);
    if (!$id) fail('ID required.');
    $allowed = ['name','type','breed','gender','age','color','weight','vaccinated','health',
                'behavior','good_with_kids','city','owner_name','owner_phone','owner_email',
                'description','photo_url','featured'];
    $sets=[]; $vals=[];
    foreach ($body as $k=>$v) {
        $dbKey = match($k) {
            'goodWithKids'=>'good_with_kids','photoUrl'=>'photo_url',
            'ownerName'=>'owner_name','ownerPhone'=>'owner_phone','ownerEmail'=>'owner_email',
            default=>$k,
        };
        if (!in_array($dbKey,$allowed)) continue;
        $sets[]=$dbKey.'=?'; $vals[]=is_bool($v)?(int)$v:$v;
    }
    if (isset($body['likes']))   { $sets[]='likes=?';    $vals[]=json_encode($body['likes']); }
    if (isset($body['dislikes'])){ $sets[]='dislikes=?'; $vals[]=json_encode($body['dislikes']); }
    if (isset($body['type']))    { $emap=['Cat'=>'🐱','Dog'=>'🐶','Bird'=>'🦜','Rabbit'=>'🐰']; $sets[]='emoji=?'; $vals[]=$emap[$body['type']]??'🐾'; }
    if (empty($sets)) fail('Nothing to update.');
    $vals[]=$id;
    $pdo->prepare('UPDATE animals SET '.implode(',',$sets).' WHERE id=?')->execute($vals);
    $updated = $pdo->query("SELECT * FROM animals WHERE id=$id")->fetch();
    ok(row_to_animal($updated), 'Animal updated.');

case 'toggle_featured':
    req_admin();
    $id=(int)($body['id']??0);
    if (!$id) fail('ID required.');
    $pdo->prepare('UPDATE animals SET featured = NOT featured WHERE id=?')->execute([$id]);
    $updated = $pdo->query("SELECT * FROM animals WHERE id=$id")->fetch();
    ok(row_to_animal($updated), 'Featured toggled.');

case 'delete_animal':
    req_admin();
    $id=(int)($body['id']??0);
    if (!$id) fail('ID required.');
    $pdo->prepare('DELETE FROM animals WHERE id=?')->execute([$id]);
    ok(null, 'Animal deleted.');

/* ══════════════ AUTH ══════════════ */
case 'register':
    $name  = trim($body['name']  ?? '');
    $email = trim($body['email'] ?? '');
    $pass  = $body['password']   ?? '';
    if (!$name||!$email||!$pass) fail('name, email, password are required.');
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) fail('Invalid email.');
    if (strlen($pass)<6) fail('Password must be at least 6 characters.');
    $exists = $pdo->prepare('SELECT id FROM users WHERE email=?');
    $exists->execute([$email]);
    if ($exists->fetch()) fail('Email already registered.');
    $hash = password_hash($pass, PASSWORD_DEFAULT);
    $pdo->prepare('INSERT INTO users (name,email,password_hash,phone,city) VALUES (?,?,?,?,?)')
        ->execute([$name,$email,$hash,$body['phone']??'',$body['city']??'']);
    $user = $pdo->query('SELECT id,name,email,phone,city,role,created_at FROM users WHERE id='.$pdo->lastInsertId())->fetch();
    ok($user, 'Registration successful.');

case 'login':
    $email = trim($body['email']    ?? '');
    $pass  = $body['password'] ?? '';
    if (!$email||!$pass) fail('email and password are required.');
    $stmt = $pdo->prepare('SELECT * FROM users WHERE email=?');
    $stmt->execute([$email]);
    $user = $stmt->fetch();
    if (!$user || !password_verify($pass, $user['password_hash'])) fail('Invalid credentials.', 401);
    unset($user['password_hash']);
    $_SESSION['user'] = $user;
    ok($user, 'Login successful.');

case 'logout':
    session_destroy();
    ok(null,'Logged out.');

case 'session':
    ok($_SESSION['user'] ?? null);

case 'update_profile':
    req_auth();
    $id = (int)$_SESSION['user']['id'];
    $name  = trim($body['name']  ?? '');
    $phone = trim($body['phone'] ?? '');
    $city  = trim($body['city']  ?? '');
    if (!$name) fail('Name is required.');
    $pdo->prepare('UPDATE users SET name=?,phone=?,city=? WHERE id=?')->execute([$name,$phone,$city,$id]);
    $updated = $pdo->query("SELECT id,name,email,phone,city,role,created_at FROM users WHERE id=$id")->fetch();
    $_SESSION['user'] = $updated;
    ok($updated,'Profile updated.');

/* ══════════════ ADMIN / USERS ══════════════ */
case 'get_users':
    req_admin();
    $rows = $pdo->query('SELECT id,name,email,phone,city,role,created_at FROM users ORDER BY created_at DESC')->fetchAll();
    ok($rows);

case 'change_user_role':
    req_admin();
    $id   = (int)($body['id']??0);
    $role = $body['role']??'';
    if (!in_array($role,['admin','user'])) fail('Invalid role.');
    $pdo->prepare('UPDATE users SET role=? WHERE id=?')->execute([$role,$id]);
    ok(null,'Role updated.');

case 'delete_user':
    req_admin();
    $id=(int)($body['id']??0);
    if (!$id) fail('ID required.');
    $pdo->prepare('DELETE FROM users WHERE id=?')->execute([$id]);
    ok(null,'User deleted.');

/* ══════════════ REQUESTS ══════════════ */
case 'add_request':
    req_auth();
    $animalId = (int)($body['animalId']??0);
    $message  = trim($body['message']??'');
    if (!$animalId||!$message) fail('animalId and message required.');
    $uid = (int)$_SESSION['user']['id'];
    $already = $pdo->prepare('SELECT id FROM adoption_requests WHERE user_id=? AND animal_id=? AND status=?');
    $already->execute([$uid,$animalId,'pending']);
    if ($already->fetch()) fail('You already have a pending request for this animal.');
    $pdo->prepare('INSERT INTO adoption_requests (user_id,animal_id,message) VALUES (?,?,?)')->execute([$uid,$animalId,$message]);
    ok(null,'Request submitted.');

case 'get_requests':
    req_auth();
    if (is_admin()) {
        $rows = $pdo->query("
            SELECT r.*, u.name as user_name, a.name as animal_name, a.emoji as animal_emoji
            FROM adoption_requests r
            LEFT JOIN users u ON u.id=r.user_id
            LEFT JOIN animals a ON a.id=r.animal_id
            ORDER BY r.created_at DESC
        ")->fetchAll();
    } else {
        $uid  = (int)$_SESSION['user']['id'];
        $stmt = $pdo->prepare("
            SELECT r.*, a.name as animal_name, a.emoji as animal_emoji
            FROM adoption_requests r
            LEFT JOIN animals a ON a.id=r.animal_id
            WHERE r.user_id=? ORDER BY r.created_at DESC
        ");
        $stmt->execute([$uid]);
        $rows = $stmt->fetchAll();
    }
    ok($rows);

case 'update_request_status':
    req_admin();
    $id     = (int)($body['id']??0);
    $status = $body['status']??'';
    if (!in_array($status,['pending','accepted','rejected'])) fail('Invalid status.');
    $pdo->prepare('UPDATE adoption_requests SET status=? WHERE id=?')->execute([$status,$id]);
    ok(null,'Status updated.');

case 'delete_request':
    req_admin();
    $id=(int)($body['id']??0);
    $pdo->prepare('DELETE FROM adoption_requests WHERE id=?')->execute([$id]);
    ok(null,'Request deleted.');

/* ══════════════ DONATIONS ══════════════ */
case 'add_donation':
    req_auth();
    $amount = (float)($body['amount']??0);
    $msg    = trim($body['message']??'');
    if ($amount < 100) fail('Minimum donation is 100 DZD.');
    $uid = (int)$_SESSION['user']['id'];
    $pdo->prepare('INSERT INTO donations (user_id,amount,message) VALUES (?,?,?)')->execute([$uid,$amount,$msg]);
    ok(null,'Donation recorded. Thank you!');

case 'get_donations':
    req_auth();
    if (is_admin()) {
        $rows = $pdo->query("SELECT d.*, u.name as user_name FROM donations d LEFT JOIN users u ON u.id=d.user_id ORDER BY d.created_at DESC")->fetchAll();
    } else {
        $uid  = (int)$_SESSION['user']['id'];
        $stmt = $pdo->prepare('SELECT * FROM donations WHERE user_id=? ORDER BY created_at DESC');
        $stmt->execute([$uid]);
        $rows = $stmt->fetchAll();
    }
    ok($rows);

/* ══════════════ STATS ══════════════ */
case 'stats':
    req_admin();
    ok([
        'animals'   => $pdo->query('SELECT COUNT(*) FROM animals')->fetchColumn(),
        'users'     => $pdo->query('SELECT COUNT(*) FROM users')->fetchColumn(),
        'requests'  => $pdo->query('SELECT COUNT(*) FROM adoption_requests')->fetchColumn(),
        'accepted'  => $pdo->query("SELECT COUNT(*) FROM adoption_requests WHERE status='accepted'")->fetchColumn(),
        'donations_total' => $pdo->query('SELECT COALESCE(SUM(amount),0) FROM donations')->fetchColumn(),
    ]);

default:
    fail("Unknown action: '$action'", 404);
}
