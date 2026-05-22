<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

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
$course_id = intval($data['course_id'] ?? 0);
$name = $conn->real_escape_string($data['name'] ?? '');
$description = $conn->real_escape_string($data['description'] ?? '');
$created_at = date('Y-m-d H:i:s');

if (!$course_id || !$name) {
    echo json_encode(['success' => false, 'message' => 'Todos los campos obligatorios son requeridos.']);
    exit;
}

$sql = "INSERT INTO unidades (course_id, name, description, created_at) VALUES ($course_id, '$name', '$description', '$created_at')";
if ($conn->query($sql)) {
    echo json_encode(['success' => true, 'unit_id' => $conn->insert_id]);
} else {
    echo json_encode(['success' => false, 'message' => 'Error al guardar la unidad.']);
}
$conn->close();
