<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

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
$password = $data['password'] ?? '';

if (!$username || !$password) {
    echo json_encode(['success' => false, 'message' => 'Usuario y contraseña son requeridos.']);
    exit;
}

$sql = "SELECT * FROM usuarios WHERE username='$username' OR email='$username' LIMIT 1";
$result = $conn->query($sql);
if ($result && $result->num_rows === 1) {
    $user = $result->fetch_assoc();
    // Comparar la contraseña en texto plano
    if ($password === $user['password']) {
        echo json_encode([
            'success' => true,
            'user_id' => $user['id'],
            'acceso' => $user['acceso'],
            'rol' => $user['rol'],
            'username' => $user['username'],
            'email' => $user['email']
        ]);
        exit;
    }
}
echo json_encode(['success' => false, 'acceso' => 'denegado', 'message' => 'Credenciales incorrectas.']);
$conn->close();
