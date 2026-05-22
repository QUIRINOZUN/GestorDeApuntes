<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(200); exit(); }

require_once 'db_config.php';

$user_id = isset($_GET['user_id']) ? intval($_GET['user_id']) : (isset($_POST['user_id']) ? intval($_POST['user_id']) : 0);
if ($user_id <= 0) {
    echo json_encode(['success' => false, 'message' => 'Falta el parámetro user_id']);
    exit;
}

$conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
if ($conn->connect_error) {
    echo json_encode(['success' => false, 'message' => 'Error de conexión a la base de datos']);
    exit;
}

$today = date('Y-m-d');
$next7 = date('Y-m-d', strtotime('+7 days'));

// Tareas pendientes
$sqlTareas = "SELECT id, title, due_date, status FROM tareas WHERE user_id = ? AND due_date BETWEEN ? AND ? AND status IN ('pendiente', 'Pendiente', 'En curso') ORDER BY due_date ASC";
$stmtT = $conn->prepare($sqlTareas);
$stmtT->bind_param('iss', $user_id, $today, $next7);
$stmtT->execute();
$resT = $stmtT->get_result();
$tareas = [];
while ($row = $resT->fetch_assoc()) {
    $tareas[] = [
        'type' => 'tarea',
        'id' => $row['id'],
        'title' => $row['title'],
        'date' => $row['due_date'],
        'status' => $row['status']
    ];
}
$stmtT->close();

// Eventos del calendario
$sqlEvents = "SELECT id, title, date, description FROM events WHERE user_id = ? AND date BETWEEN ? AND ? ORDER BY date ASC";
$stmtE = $conn->prepare($sqlEvents);
$stmtE->bind_param('iss', $user_id, $today, $next7);
$stmtE->execute();
$resE = $stmtE->get_result();
$events = [];
while ($row = $resE->fetch_assoc()) {
    $events[] = [
        'type' => 'evento',
        'id' => $row['id'],
        'title' => $row['title'],
        'date' => $row['date'],
        'description' => $row['description']
    ];
}
$stmtE->close();

$conn->close();

// Unir y ordenar por fecha
$notificaciones = array_merge($tareas, $events);
usort($notificaciones, function($a, $b) {
    return strcmp($a['date'], $b['date']);
});

echo json_encode(['success' => true, 'notificaciones' => $notificaciones]);
