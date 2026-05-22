<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(200); exit(); }
require_once 'db_config.php';

$data = json_decode(file_get_contents('php://input'), true);
$id = isset($data['id']) ? intval($data['id']) : 0;
$status = isset($data['status']) ? trim($data['status']) : '';
$period_start = isset($data['period_start']) ? trim($data['period_start']) : null;
$period_end = isset($data['period_end']) ? trim($data['period_end']) : null;
$name = isset($data['name']) ? trim($data['name']) : '';
$description = isset($data['description']) ? trim($data['description']) : '';

if ($id <= 0) {
    echo json_encode(['success' => false, 'message' => 'Falta el id de la unidad.']);
    exit;
}

$conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
if ($conn->connect_error) {
    echo json_encode(['success' => false, 'message' => 'Error de conexión a la base de datos.']);
    exit;
}

$sql = "UPDATE unidades SET status=?, period_start=?, period_end=?, name=?, description=? WHERE id=?";
$stmt = $conn->prepare($sql);
if (!$stmt) {
    echo json_encode(['success' => false, 'message' => 'Error en prepare', 'error' => $conn->error]);
    exit;
}
$stmt->bind_param('sssssi', $status, $period_start, $period_end, $name, $description, $id);
if ($stmt->execute()) {
    echo json_encode(['success' => true]);
} else {
    echo json_encode(['success' => false, 'message' => 'Error al actualizar la unidad.']);
}
$stmt->close();
$conn->close();
