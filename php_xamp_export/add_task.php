<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(200); exit(); }
header('Content-Type: application/json');
require_once 'db_config.php';

$data = json_decode(file_get_contents('php://input'), true);
if (!isset($data['user_id'], $data['curso_id'], $data['description'], $data['due_date'], $data['status'], $data['priority'])) {
    echo json_encode(['success' => false, 'message' => 'Datos incompletos', 'data' => $data]);
    exit;
}

$conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
if ($conn->connect_error) {
    echo json_encode(['success' => false, 'message' => 'Error de conexión']);
    exit;
}

$title = $data['description'];
$stmt = $conn->prepare("INSERT INTO tareas (user_id, curso_id, title, description, due_date, status, priority, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, NOW())");
$stmt->bind_param('iisssss', $data['user_id'], $data['curso_id'], $title, $data['description'], $data['due_date'], $data['status'], $data['priority']);
if ($stmt->execute()) {
    echo json_encode(['success' => true, 'message' => 'Tarea agregada']);
} else {
    echo json_encode(['success' => false, 'message' => 'Error al agregar', 'error' => $stmt->error]);
}
$stmt->close();
$conn->close();
