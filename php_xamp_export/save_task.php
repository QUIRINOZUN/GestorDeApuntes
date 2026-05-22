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
$title = $conn->real_escape_string($data['title'] ?? '');
$description = $conn->real_escape_string($data['description'] ?? '');
$user_id = intval($data['user_id'] ?? 0);
$due_date = $conn->real_escape_string($data['due_date'] ?? '');
$status = $conn->real_escape_string($data['status'] ?? 'pendiente');
$priority = $conn->real_escape_string($data['priority'] ?? 'media');
$created_at = date('Y-m-d H:i:s');

if (!$title || !$user_id || !$due_date) {
    echo json_encode(['success' => false, 'message' => 'Todos los campos obligatorios son requeridos.']);
    exit;
}

$sql = "INSERT INTO tareas (user_id, title, description, due_date, status, priority, created_at) VALUES ($user_id, '$title', '$description', '$due_date', '$status', '$priority', '$created_at')";
if ($conn->query($sql)) {
    echo json_encode(['success' => true, 'task_id' => $conn->insert_id]);
} else {
    echo json_encode(['success' => false, 'message' => 'Error al guardar la tarea.']);
}
$conn->close();
