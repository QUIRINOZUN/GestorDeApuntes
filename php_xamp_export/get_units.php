<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(200); exit(); }
// get_units.php
// Devuelve las unidades de un curso específico
require_once 'db_config.php';

$courseId = isset($_GET['courseId']) ? intval($_GET['courseId']) : 0;
if ($courseId <= 0) {
    echo json_encode(['error' => 'Falta el parámetro courseId']);
    exit;
}

$conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
if ($conn->connect_error) {
    echo json_encode(['error' => 'Error de conexión a la base de datos']);
    exit;
}

$sql = "SELECT id, course_id AS courseId, name, description, created_at FROM unidades WHERE course_id = ? ORDER BY id ASC";
$stmt = $conn->prepare($sql);
$stmt->bind_param('i', $courseId);
$stmt->execute();
$result = $stmt->get_result();

$units = [];
while ($row = $result->fetch_assoc()) {
    $units[] = $row;
}

echo json_encode($units);

$stmt->close();
$conn->close();
