<?php
// Submit quiz answers and store score
session_start();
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

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["error"=> "Method not allowed"]);
    exit;
}

$input = json_decode(file_get_contents("php://input"), true);

if ($input === null) {
    http_response_code(400);
    echo json_encode(["error" => "Invalid JSON"]);
    exit;
}
$user_id = $input['user_id'] ?? 0;
$username = $input['username'] ?? '';
$user_answers = $input['answers'] ?? [];
$quiz_data = $input['quiz_data'] ?? null;
$category = $input['category'] ?? '';

// Validate required fields
if (empty($user_id) || empty($username) || empty($user_answers) || empty($quiz_data) || empty($category)) {
    http_response_code(400);
    echo json_encode(["error" => "Missing required fields"]);
    exit;
}

try {
    // Calculate score
    $score = 0;
    $total_questions = count($quiz_data["questions"]);

    for ($i = 0; $i < $total_questions; $i++) {
        if (isset($user_answers[$i]) && 
            $user_answers[$i] === $quiz_data["questions"][$i]["correct_answer"]) {
            $score++;
        }
    }

    // Store scores in database
    $stmt = $pdo->prepare("INSERT INTO scores (user_id, username, category, score, total_questions) VALUES (?, ?, ?, ?, ?)");
    $stmt->execute([$user_id, $username, $category, $score, $total_questions]);

    // Clear session data if it exists
    if (isset($_SESSION["current_quiz"])) {
        unset($_SESSION["current_quiz"]);
    }
    if (isset($_SESSION["quiz_category"])) {
        unset($_SESSION["quiz_category"]);
    }

    echo json_encode([
        "success" => true,
        "score" => $score,
        "total" => $total_questions,
        "percentage" => round(($score / $total_questions) * 100, 2),
        "category" => $category
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => "Score submission failed: " . $e->getMessage()]);
}
?>