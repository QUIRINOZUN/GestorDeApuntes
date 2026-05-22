<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(200); exit(); }

require_once 'db_config.php';

$conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
if ($conn->connect_error) {
    echo json_encode(['success' => false, 'message' => 'Error de conexión a la base de datos.']);
    exit;
}

$unit_id = isset($_GET['unit_id']) ? intval($_GET['unit_id']) : 0;
$course_id = isset($_GET['course_id']) ? intval($_GET['course_id']) : 0;

if ($unit_id > 0) {
    // Notas de una unidad específica
    $sql = "SELECT * FROM notas WHERE unit_id = $unit_id ORDER BY created_at DESC";
} elseif ($course_id > 0) {
    // Notas de todas las unidades de un curso
    $sql = "SELECT n.* FROM notas n INNER JOIN unidades u ON n.unit_id = u.id WHERE u.course_id = $course_id ORDER BY n.created_at DESC";
} else {
    echo json_encode(['success' => false, 'message' => 'Falta el parámetro unit_id o course_id']);
    exit;
}

$result = $conn->query($sql);
$notas = [];
if ($result) {
    while ($row = $result->fetch_assoc()) {
        $notas[] = $row;
    }
}
$conn->close();
echo json_encode(['success' => true, 'notas' => $notas]);
