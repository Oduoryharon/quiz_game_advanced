<?php
//User login endpoint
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

//Only allow POST request
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed"]);
    exit;
}

// Get and validate input data
$input = json_decode(file_get_contents("php://input"), true);

//Validate JSON decode
if ($input === null) {
    http_response_code(400);
    echo json_encode(["error" => "Invalid JSON"]);
    exit;
}

$username = trim($input["username"] ?? "");
$password = $input["password"] ?? "";

//Validate required fields
if (empty($username) || empty($password)) {
    http_response_code(400);
    echo json_encode(["error" => "Username and password are required"]);
    exit;
}

try{
    //Find user by Username
    $stmt = $pdo->prepare("SELECT id,username,email,password From users WHERE username = ?");
    $stmt->execute([$username]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    //Check if user exists and password is correct
    if (!$user || !password_verify($password,$user["password"])) {
        http_response_code(401);
        echo json_encode(["error" => "Invalid username or password"]);
        exit;
    }

    //Create session
    $_SESSION["user_id"] = $user["id"];
    $_SESSION["username"] = $user["username"];
    $_SESSION["email"] = $user["email"];

    echo json_encode([
        "success" => true,
        "message" => "Login successful",
        "user" => [
            "id" => $user["id"],
            "username" => $user["username"],
            "email" => $user["email"]
        ]
        ]);
        
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => "Login failed"]);
}

?>