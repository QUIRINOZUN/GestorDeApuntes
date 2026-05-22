<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}
error_reporting(0);
ini_set('display_errors', 0);
require 'db_config.php';

header('Content-Type: application/json');
$data = json_decode(file_get_contents('php://input'), true);
// DEBUG: Log de datos recibidos
file_put_contents(__DIR__ . '/log_update_course.txt', print_r($data, true));

$id = isset($data['id']) ? intval($data['id']) : null;
$name = isset($data['name']) ? $data['name'] : null;
$instructor = isset($data['instructor']) ? $data['instructor'] : null;
// Sanitizar: asegurarse de que solo sean string o null
if (is_array($name)) $name = '';
if (is_array($instructor)) $instructor = '';

if (!$id || !isset($name) || trim($name) === '') {
    echo json_encode(['error' => 'Faltan datos obligatorios']);
    exit;
}

// Si instructor es null o vacío, solo actualiza el nombre
if ($instructor === null || trim($instructor) === "") {
    $sql = "UPDATE cursos SET name = ? WHERE id = ?";
    $stmt = $conn->prepare($sql);
    if ($stmt === false) {
        echo json_encode(['error' => 'Error en prepare: ' . $conn->error]);
        $conn->close();
        exit();
    }
    $stmt->bind_param("si", $name, $id);
} else {
    $sql = "UPDATE cursos SET name = ?, instructor = ? WHERE id = ?";
    $stmt = $conn->prepare($sql);
    if ($stmt === false) {
        echo json_encode(['error' => 'Error en prepare: ' . $conn->error]);
        $conn->close();
        exit();
    }
    $stmt->bind_param("ssi", $name, $instructor, $id);
}

if ($stmt->execute()) {
    echo json_encode(['success' => true]);
} else {
    echo json_encode(['error' => $stmt->error]);
}
$stmt->close();
$conn->close();
?>
