<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(200); exit(); }

require_once 'db_config.php';

$data = json_decode(file_get_contents('php://input'), true);
$id = isset($data['id']) ? intval($data['id']) : 0;
$title = isset($data['title']) ? trim($data['title']) : '';
$content = isset($data['content']) ? trim($data['content']) : '';
$keyConcepts = isset($data['key_concepts']) ? trim($data['key_concepts']) : (isset($data['keyConcepts']) ? trim($data['keyConcepts']) : '');
$summary = isset($data['summary']) ? trim($data['summary']) : '';

if ($id <= 0 || $title === '' || $content === '') {
    echo json_encode(['success' => false, 'message' => 'Faltan datos obligatorios (id, title, content)']);
    exit;
}

$conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
if ($conn->connect_error) {
    echo json_encode(['success' => false, 'message' => 'Error de conexión a la base de datos.']);
    exit;
}

$sql = "UPDATE notas SET title = ?, content = ?, key_concepts = ?, summary = ? WHERE id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param('ssssi', $title, $content, $keyConcepts, $summary, $id);
if ($stmt->execute()) {
    echo json_encode(['success' => true]);
} else {
    echo json_encode(['success' => false, 'message' => 'No se pudo actualizar la nota.']);
}
$stmt->close();
$conn->close();
