<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
// delete_course.php
// Elimina un curso y su relación con el usuario
header('Content-Type: application/json');
require_once 'db_config.php';

$data = json_decode(file_get_contents('php://input'), true);
if (!$data) $data = $_POST;

$id = isset($data['id']) ? intval($data['id']) : 0;
$user_id = isset($data['user_id']) ? intval($data['user_id']) : 0;

if ($id <= 0 || $user_id <= 0) {
    echo json_encode(['error' => 'Faltan datos obligatorios (id, user_id)']);
    exit;
}

$conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
if ($conn->connect_error) {
    echo json_encode(['error' => 'Error de conexión a la base de datos']);
    exit;
}

// Eliminar la relación usuario-curso
$sql = "DELETE FROM usuarios_cursos WHERE user_id = ? AND curso_id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param('ii', $user_id, $id);
$stmt->execute();
$stmt->close();

// Si el curso ya no tiene usuarios asociados, eliminar el curso
$sql2 = "SELECT COUNT(*) as total FROM usuarios_cursos WHERE curso_id = ?";
$stmt2 = $conn->prepare($sql2);
$stmt2->bind_param('i', $id);
$stmt2->execute();
$result2 = $stmt2->get_result();
$row2 = $result2->fetch_assoc();
$stmt2->close();

if ($row2['total'] == 0) {
    $sql3 = "DELETE FROM cursos WHERE id = ?";
    $stmt3 = $conn->prepare($sql3);
    $stmt3->bind_param('i', $id);
    $stmt3->execute();
    $stmt3->close();
}

$conn->close();
echo json_encode(['success' => true]);
