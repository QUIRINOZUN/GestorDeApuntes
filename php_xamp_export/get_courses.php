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

$user_id = isset($_GET['user_id']) ? intval($_GET['user_id']) : null;

if ($user_id) {
    $sql = "SELECT c.id, c.name, c.description, c.instructor
            FROM cursos c
            INNER JOIN usuarios_cursos uc ON c.id = uc.curso_id
            WHERE uc.user_id = ?";
    $stmt = $conn->prepare($sql);
    if ($stmt === false) {
        echo json_encode(['error' => 'Error en prepare: ' . $conn->error]);
        $conn->close();
        exit();
    }
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();
} else {
    $sql = "SELECT id, name, description, instructor FROM cursos";
    $result = $conn->query($sql);
    if ($result === false) {
        echo json_encode(['error' => 'Error en query: ' . $conn->error]);
        $conn->close();
        exit();
    }
}

$courses = [];
while ($row = $result->fetch_assoc()) {
    $courses[] = $row;
}

echo json_encode($courses);

if (isset($stmt)) $stmt->close();
$conn->close();
?>
