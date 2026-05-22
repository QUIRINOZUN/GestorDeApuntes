<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(200); exit(); }

require_once 'db_config.php';

$data = json_decode(file_get_contents('php://input'), true);
$userId = isset($data['id']) ? intval($data['id']) : (isset($data['userId']) ? intval($data['userId']) : 0);
$username = isset($data['username']) ? trim($data['username']) : '';
$email = isset($data['email']) ? trim($data['email']) : '';

if ($userId <= 0 || $username === '' || $email === '') {
    echo json_encode(['success' => false, 'message' => 'Faltan datos obligatorios (userId, username, email)']);
    exit;
}

$conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
if ($conn->connect_error) {
    echo json_encode(['success' => false, 'message' => 'Error de conexión a la base de datos']);
    exit;
}

$sql = "UPDATE usuarios SET username = ?, email = ? WHERE id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param('ssi', $username, $email, $userId);
if ($stmt->execute()) {
    echo json_encode(['success' => true]);
} else {
    echo json_encode(['success' => false, 'message' => 'No se pudo actualizar el perfil']);
}
$stmt->close();
$conn->close();
