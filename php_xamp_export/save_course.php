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
$name = $conn->real_escape_string($data['name'] ?? '');
$description = $conn->real_escape_string($data['description'] ?? '');
$instructor = $conn->real_escape_string($data['instructor'] ?? '');
$user_id = intval($data['user_id'] ?? 0);
$created_at = date('Y-m-d H:i:s');

if (!$name || !$user_id) {
    echo json_encode(['success' => false, 'message' => 'Todos los campos obligatorios son requeridos.']);
    exit;
}

$properties = isset($data['properties']) ? $conn->real_escape_string(json_encode($data['properties'])) : null;

$sql = "INSERT INTO cursos (user_id, name, description, instructor, created_at, properties) VALUES ($user_id, '$name', '$description', '$instructor', '$created_at', " . ($properties !== null ? "'$properties'" : "NULL") . ")";
if ($conn->query($sql)) {
    echo json_encode(['success' => true, 'course_id' => $conn->insert_id]);
} else {
    echo json_encode(['success' => false, 'message' => 'Error al guardar el curso.']);
}
$conn->close();
