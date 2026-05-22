<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(200); exit(); }

require_once 'db_config.php';

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$data = json_decode(file_get_contents('php://input'), true);
$title = isset($data['title']) ? trim($data['title']) : '';
$content = isset($data['content']) ? trim($data['content']) : '';
$keyConcepts = isset($data['key_concepts']) ? trim($data['key_concepts']) : (isset($data['keyConcepts']) ? trim($data['keyConcepts']) : '');
$summary = isset($data['summary']) ? trim($data['summary']) : '';
$user_id = isset($data['user_id']) ? intval($data['user_id']) : 0;
$unit_id = isset($data['unit_id']) ? intval($data['unit_id']) : 0;
$created_at = date('Y-m-d H:i:s');

if ($title === '' || $content === '' || $user_id <= 0 || $unit_id <= 0) {
    echo json_encode(['success' => false, 'message' => 'Faltan datos obligatorios (title, content, user_id, unit_id)']);
    exit;
}

$conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
if ($conn->connect_error) {
    echo json_encode(['success' => false, 'message' => 'Error de conexión a la base de datos.']);
    exit;
}

$sql = "INSERT INTO notas (user_id, unit_id, title, content, key_concepts, summary, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)";
$stmt = $conn->prepare($sql);
if (!$stmt) {
    echo json_encode(['success' => false, 'message' => 'Error en prepare', 'error' => $conn->error]);
    exit;
}
$stmt->bind_param('iisssss', $user_id, $unit_id, $title, $content, $keyConcepts, $summary, $created_at);
if ($stmt->execute()) {
    echo json_encode(['success' => true, 'note_id' => $stmt->insert_id]);
} else {
    echo json_encode(['success' => false, 'message' => 'Error al guardar la nota.']);
}
$stmt->close();
$conn->close();
