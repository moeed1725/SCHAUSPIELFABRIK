<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'vendor/autoload.php';

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $name = $_POST['name'] ?? '';
    $email = $_POST['email'] ?? '';
    $phone = $_POST['phone'] ?? '';

    // Handle uploaded PDF
    $pdfPath = $_FILES['pdf']['tmp_name'] ?? '';
    $pdfName = $_FILES['pdf']['name'] ?? 'FormDetails.pdf';

    $mail = new PHPMailer(true);

    try {
        // SMTP config
        $mail->isSMTP();
        $mail->Host = 'smtp.gmail.com'; // change if using other service
        $mail->SMTPAuth = true;
        $mail->Username = 'usamafaheemahmed80@gmail.com'; // your SMTP email
        $mail->Password = 'wyeo ltcf khsv ulcx';    // app password (not Gmail login pass!)
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port = 587;

        // Sender/Receiver
        $mail->setFrom('usamafaheemahmed80@gmail.com', 'SCHAUSPIELFABRIK');
        $mail->addAddress(
            $email,
            $name
        );

        // Attachment (the uploaded PDF)
        if ($pdfPath) {
            $mail->addAttachment($pdfPath, $pdfName);
        }

        // Email content
        $mail->isHTML(true);
        $mail->Subject = "Neue Formular-Einsendung von $name";
        $mail->Body = "
    <h3>Formulardetails</h3>
    <p><b>Name:</b> $name</p>
    <p><b>E-Mail:</b> $email</p>
    <p><b>Telefon:</b> $phone</p>
    ";


        $mail->send();
        echo "Message has been sent successfully!";
    } catch (Exception $e) {
        echo "Message could not be sent. Error: {$mail->ErrorInfo}";
    }
} else {
    echo "Invalid Request.";
}
