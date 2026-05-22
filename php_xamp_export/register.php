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
$username = $conn->real_escape_string($data['username'] ?? '');
$email = $conn->real_escape_string($data['email'] ?? '');
$password = $data['password'] ?? '';
// Valores por defecto
$rol = 'usuario';
$acceso = 'permitido';

if (!$username || !$email || !$password) {
    echo json_encode(['success' => false, 'message' => 'Todos los campos son requeridos.']);
    exit;
}

$sql = "SELECT id FROM usuarios WHERE username='$username' OR email='$email'";
$result = $conn->query($sql);
if ($result && $result->num_rows > 0) {
    echo json_encode(['success' => false, 'message' => 'El usuario o correo ya está registrado.']);
    exit;
}

// Guardar la contraseña en texto plano (NO recomendado para producción)
$sql = "INSERT INTO usuarios (username, email, password, rol, acceso) VALUES ('$username', '$email', '$password', '$rol', '$acceso')";
if ($conn->query($sql)) {
    echo json_encode(['success' => true]);
} else {
    echo json_encode(['success' => false, 'message' => 'Error al registrar el usuario.']);
}
$conn->close();
