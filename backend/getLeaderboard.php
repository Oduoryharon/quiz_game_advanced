<?php
// Get leaderboard data
header("Content-Type: application/json");

// Add CORS headers for frontend integration
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once "config.php";

$category = $_GET['category'] ?? '';

try {
    if ($category) {
        // Get leaderboard for specific category
        $stmt = $pdo->prepare("SELECT username, score, completed_at FROM scores WHERE category = ? ORDER BY score DESC, completed_at ASC LIMIT 10");
        $stmt->execute([$category]);
    } else {
        // Get overall leaderboard
        $stmt = $pdo->query("SELECT username, category, score, completed_at FROM scores ORDER BY score DESC, completed_at ASC LIMIT 10");
    }
    
    $results = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($results);
} catch(Exception $e) {
    echo json_encode(["error" => $e->getMessage()]);
}
?>