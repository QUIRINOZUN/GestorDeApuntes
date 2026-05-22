<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Content-Type: application/json');
require_once 'db_config.php';

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$unitId = isset($_GET['unitId']) ? intval($_GET['unitId']) : 0;
if ($unitId <= 0) {
    echo json_encode(['success' => false, 'message' => 'Falta el parámetro unitId']);
    exit;
}

$conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
if ($conn->connect_error) {
    echo json_encode(['success' => false, 'message' => 'Error de conexión a la base de datos.']);
    exit;
}

$sql = "SELECT id, name, description, status, period_start, period_end, course_id AS courseId FROM unidades WHERE id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param('i', $unitId);
$stmt->execute();
$result = $stmt->get_result();

if ($row = $result->fetch_assoc()) {
    echo json_encode($row);
} else {
    echo json_encode(['success' => false, 'message' => 'Unidad no encontrada']);
}

$stmt->close();
$conn->close();
