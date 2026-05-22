<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(200); exit(); }

require_once 'db_config.php';

$data = json_decode(file_get_contents('php://input'), true);
$userId = isset($data['userId']) ? intval($data['userId']) : 0;
$currentPassword = isset($data['currentPassword']) ? $data['currentPassword'] : '';
$newPassword = isset($data['newPassword']) ? $data['newPassword'] : '';

if ($userId <= 0 || $currentPassword === '' || $newPassword === '') {
    echo json_encode(['success' => false, 'message' => 'Faltan datos obligatorios (userId, currentPassword, newPassword)']);
    exit;
}

$conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
if ($conn->connect_error) {
    echo json_encode(['success' => false, 'message' => 'Error de conexión a la base de datos']);
    exit;
}

// Verificar contraseña actual
$sql = "SELECT password FROM usuarios WHERE id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param('i', $userId);
$stmt->execute();
$stmt->bind_result($dbPassword);
if ($stmt->fetch()) {
    if ($dbPassword !== $currentPassword) {
        echo json_encode(['success' => false, 'message' => 'La contraseña actual es incorrecta']);
        $stmt->close();
        $conn->close();
        exit;
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Usuario no encontrado']);
    $stmt->close();
    $conn->close();
    exit;
}
$stmt->close();

// Actualizar contraseña
$sql = "UPDATE usuarios SET password = ? WHERE id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param('si', $newPassword, $userId);
if ($stmt->execute()) {
    echo json_encode(['success' => true]);
} else {
    echo json_encode(['success' => false, 'message' => 'No se pudo actualizar la contraseña']);
}
$stmt->close();
$conn->close();
