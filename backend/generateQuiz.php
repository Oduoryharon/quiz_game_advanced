<?php
// Generate quiz questions using AI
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

$category = trim($input["category"] ?? "");

if (empty($category)) {
    http_response_code(400);
    echo json_encode(["error" => "Category is required"]);
    exit;
}

try {
    //Call Python AI service
    $aiServiceUrl = "http://127.0.0.1:9999/generate_quiz";

    $postData = json_encode(["category" => $category]);

    $context = stream_context_create([
        "http" => [
            "method" => "POST",
            "header" => "Content-Type: application/json",
            "content" => $postData
        ]
        ]);

        $response = file_get_contents($aiServiceUrl, false, $context);

        if ($response === false) {
            throw new Exception("Failed to connect to AI service");
        }

        $aiResponse = json_decode($response, true);

        //  || $aiResponse["status"] !== "success"
        if ($aiResponse === null) {
            throw new Exception("Failed to decode AI response");
        }

        // Skip status check for now - just try to process
        if (!isset($aiResponse["quiz_data"]) || !isset($aiResponse["quiz_data"]["questions"])) {
            throw new Exception("Invalid quiz data structure: " . json_encode($aiResponse));
        } 

        // Return questions to user (without correct answers)
        $userQuiz = [
            "category" => $category,
            "questions" => []
        ];

        foreach ($aiResponse["quiz_data"]["questions"] as $q) {
            $userQuiz["questions"][] = [
                "question" => $q["question"],
                "options" => $q["options"]
                // Do not include correct answer for user
            ];
        }

        // store full quiz data in session for later scoring
        session_start();
        $_SESSION["current_quiz"] = $aiResponse["quiz_data"];
        $_SESSION["quiz_category"] = $category;
        
        // Also return the quiz data with correct answers for frontend storage
        $userQuiz["quiz_id"] = session_id();
        $userQuiz["full_quiz_data"] = $aiResponse["quiz_data"];

        echo json_encode($userQuiz);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => "Quiz generation failed: " . $e->getMessage()]);
}
?>