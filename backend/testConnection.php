<?php
// Test database connection
header("Content-type: application/json");
require_once "config.php";

try {
    $stmt = $pdo->query("SELECT count(*) FROM users");
    $userCount = $stmt->fetchColumn();

    $stmt = $pdo->query("SELECT COUNT(*) FROM scores");
    $scoreCount = $stmt->fetchColumn();

    echo json_encode([
        "status" => "success",
        "message" => "Database connection successful.",
        "users" => $userCount,
        "scores" => $scoreCount
    ]);
} catch (Exception $e) {
    echo json_encode([
        "status" => "error",
        "message" => $e->getMessage()
    ]);
}
?>