<?php
ini_set('display_errors', 0);
ini_set('display_startup_errors', 0);
error_reporting(0);
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS, PUT, DELETE");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header('Content-Type: application/json; charset=utf-8');
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

include 'db_config.php';

$conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(['error' => 'Error de conexión a la base de datos', 'sql_error' => $conn->connect_error]);
    exit();
}

$data = json_decode(file_get_contents('php://input'), true);

if (!isset($data['id']) || !isset($data['title']) || !isset($data['date']) || !isset($data['description'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Datos incompletos para actualizar el evento']);
    exit();
}

$id = intval($data['id']);
$title = $conn->real_escape_string($data['title']);
$date = $conn->real_escape_string($data['date']);
$description = $conn->real_escape_string($data['description']);

$sql = "UPDATE events SET title='$title', date='$date', description='$description' WHERE id=$id";

if ($conn->query($sql) === TRUE) {
    echo json_encode(['success' => true]);
} else {
    http_response_code(500);
    echo json_encode([
        'error' => 'Error al actualizar el evento',
        'sql_error' => $conn->error,
        'sql_query' => $sql,
        'input_data' => $data
    ]);
}

$conn->close();
