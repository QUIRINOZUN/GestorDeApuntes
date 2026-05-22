<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

require_once __DIR__ . '/db_config.php';

// Crear la conexión usando las constantes
$conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

header('Content-Type: application/json');
$data = json_decode(file_get_contents('php://input'), true);

$user_id = isset($data['user_id']) ? intval($data['user_id']) : null;
$name = isset($data['name']) ? $data['name'] : null;
$instructor = isset($data['instructor']) ? $data['instructor'] : null;

if (!$user_id || !$name || !$instructor) {
    echo json_encode(['error' => 'Faltan datos obligatorios']);
    exit;
}

$sql = "INSERT INTO cursos (name, instructor, created_at) VALUES (?, ?, NOW())";
$stmt = $conn->prepare($sql);
if ($stmt === false) {
    echo json_encode(['error' => 'Error en prepare: ' . $conn->error]);
    $conn->close();
    exit();
}
$stmt->bind_param("ss", $name, $instructor);

if ($stmt->execute()) {
    $curso_id = $stmt->insert_id;
    // Asocia el curso al usuario en usuarios_cursos
    $sql2 = "INSERT INTO usuarios_cursos (user_id, curso_id) VALUES (?, ?)";
    $stmt2 = $conn->prepare($sql2);
    $stmt2->bind_param("ii", $user_id, $curso_id);
    $stmt2->execute();
    $stmt2->close();

    echo json_encode(['success' => true, 'id' => $curso_id]);
} else {
    echo json_encode(['error' => $stmt->error]);
}
$stmt->close();
$conn->close();
?>
