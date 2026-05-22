<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(200); exit(); }
// add_unit.php
// Agrega una nueva unidad a un curso
require_once 'db_config.php';

// Obtener datos del POST
$data = json_decode(file_get_contents('php://input'), true);
$courseId = isset($data['courseId']) ? intval($data['courseId']) : 0;
$name = isset($data['name']) ? trim($data['name']) : '';
$description = isset($data['description']) ? trim($data['description']) : '';

if ($courseId <= 0 || $name === '') {
    echo json_encode(['error' => 'Faltan datos obligatorios (courseId, name)']);
    exit;
}

$conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
if ($conn->connect_error) {
    echo json_encode(['error' => 'Error de conexión a la base de datos']);
    exit;
}

$sql = "INSERT INTO unidades (course_id, name, description, created_at) VALUES (?, ?, ?, NOW())";
$stmt = $conn->prepare($sql);
$stmt->bind_param('iss', $courseId, $name, $description);
if ($stmt->execute()) {
    echo json_encode(['success' => true, 'unitId' => $stmt->insert_id]);
} else {
    echo json_encode(['error' => 'No se pudo agregar la unidad']);
}

$stmt->close();
$conn->close();
