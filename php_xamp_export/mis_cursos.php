<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
// mis_cursos.php
// Devuelve los cursos en los que está inscrito un usuario
header('Content-Type: application/json');

require_once 'db_config.php'; // Debes tener un archivo de configuración de conexión

if (!isset($_GET['user_id'])) {
    echo json_encode(['error' => 'Falta el parámetro user_id']);
    exit;
}

$user_id = intval($_GET['user_id']);

$conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
if ($conn->connect_error) {
    echo json_encode(['error' => 'Error de conexión a la base de datos']);
    exit;
}

$sql = "SELECT c.id, c.name, c.description, c.instructor, c.created_at
        FROM cursos c
        INNER JOIN usuarios_cursos uc ON c.id = uc.curso_id
        WHERE uc.user_id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param('i', $user_id);
$stmt->execute();
$result = $stmt->get_result();

$cursos = [];
while ($row = $result->fetch_assoc()) {
    $cursos[] = $row;
}

$stmt->close();
$conn->close();

echo json_encode($cursos);
