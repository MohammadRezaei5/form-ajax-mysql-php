<?php

$servername = ""; //servername
$username = ""; //username
$password = ""; //password
$dbname = "form_data";

header('Content-Type: application/json');


$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {

    error_log("Connection failed: " . $conn->connect_error);
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'خطا در اتصال به پایگاه داده.']);
    exit();
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $stmt = $conn->prepare("INSERT INTO users (name, email) VALUES (?, ?)");
    $stmt->bind_param("ss", $_POST['name'], $_POST['email']);

    if ($stmt->execute()) {
        $last_id = $stmt->insert_id;
        echo json_encode(['success' => true, 'id' => $last_id, 'message' => 'رکورد جدید با موفقیت ایجاد شد.']);
    } else {
        error_log("SQL Error: " . $stmt->error);
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'خطا در ثبت اطلاعات.']);
    }
    $stmt->close();
} else {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Invalid request method.']);
}

$conn->close();
