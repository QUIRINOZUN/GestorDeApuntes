<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(200); exit(); }

$host = 'localhost';
$db = 'gestor_academico';
$user = 'root';
$pass = '';

$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) {
    echo json_encode(['success' => false, 'message' => 'Error de conexión a la base de datos.']);
    exit;
}

$data = json_decode(file_get_contents('php://input'), true);
$title = $conn->real_escape_string($data['title'] ?? '');
$content = $conn->real_escape_string($data['content'] ?? '');
$user_id = intval($data['user_id'] ?? 0);
$unit_id = intval($data['unit_id'] ?? 0);
$created_at = date('Y-m-d H:i:s');

if (!$title || !$content || !$user_id || !$unit_id) {
    echo json_encode(['success' => false, 'message' => 'Todos los campos son requeridos (title, content, user_id, unit_id).']);
    exit;
}

$sql = "INSERT INTO notas (user_id, unit_id, title, content, created_at) VALUES ($user_id, $unit_id, '$title', '$content', '$created_at')";
if ($conn->query($sql)) {
    echo json_encode(['success' => true, 'note_id' => $conn->insert_id]);
} else {
    echo json_encode(['success' => false, 'message' => 'Error al guardar la nota.']);
}
$conn->close();
