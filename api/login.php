<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// تضمين ملف الاتصال بقاعدة البيانات
require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    $national_id = $data['national_id'] ?? '';
    $password = $data['password'] ?? '';

    if (empty($national_id) || empty($password)) {
        echo json_encode([
            'success' => false,
            'message' => 'الرجاء إدخال الرقم الوطني وكلمة المرور'
        ]);
        exit;
    }

    // البحث عن المستخدم في قاعدة البيانات
    $stmt = $conn->prepare("SELECT * FROM users WHERE national_id = ? AND password = ?");
    $stmt->bind_param("ss", $national_id, $password);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows > 0) {
        $user = $result->fetch_assoc();

        // إزالة كلمة المرور من البيانات المرسلة
        unset($user['password']);

        echo json_encode([
            'success' => true,
            'message' => 'تم تسجيل الدخول بنجاح',
            'user' => $user
        ]);
    } else {
        echo json_encode([
            'success' => false,
            'message' => 'الرقم الوطني أو كلمة المرور غير صحيحة'
        ]);
    }

    $stmt->close();
    $conn->close();
} else {
    echo json_encode([
        'success' => false,
        'message' => 'طريقة الطلب غير صحيحة'
    ]);
}
?>