<?php
/**
 * Receive a website enquiry and email it to the school inbox.
 *
 * This file runs on the cPanel server. The browser cannot send mail by itself.
 * JavaScript posts the contact form here after the page checks the fields.
 *
 * Law of Validation: every field is checked again on the server.
 * Browser checks can be skipped, so the server must not trust them.
 */

header("Content-Type: application/json; charset=UTF-8");

$schoolInbox = "info@talemorg.co.za";
$fromAddress = "Talem Junior School <info@talemorg.co.za>";

/**
 * Send a JSON reply and stop.
 *
 * @param bool   $ok      Whether the enquiry was accepted.
 * @param string $error   Message shown to the visitor when $ok is false.
 * @param int    $status  HTTP status code.
 */
function reply($ok, $error = "", $status = 200)
{
    http_response_code($status);
    echo json_encode([
        "ok" => $ok,
        "error" => $error,
    ]);
    exit;
}

/**
 * Read a posted field as trimmed text.
 * Missing fields become an empty string.
 */
function posted($key)
{
    if (!isset($_POST[$key]) || !is_string($_POST[$key])) {
        return "";
    }

    return trim($_POST[$key]);
}

/**
 * Remove line breaks so a visitor cannot inject extra email headers.
 */
function safeHeaderValue($value)
{
    return str_replace(["\r", "\n"], "", $value);
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    reply(false, "Please submit the enquiry form.", 405);
}

// Hidden field. People leave it empty. Many bots fill every input.
if (posted("website") !== "") {
    reply(true);
}

$name = posted("name");
$email = posted("email");
$phone = posted("phone");
$subject = posted("subject");
$message = posted("message");

// The dropdown value is a short code. The label is what the school sees.
$subjects = [
    "general" => "General Information",
    "nursery" => "Nursery, ages 0-2",
    "kindergarten" => "Kindergarten, ages 2-4",
    "preschool" => "Pre-school, ages 5-6",
    "literacy" => "English literacy tutorials",
];

if (strlen($name) < 2) {
    reply(false, "Please enter a name.", 400);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    reply(false, "Please enter a valid email address.", 400);
}

if (strlen($phone) < 7) {
    reply(false, "Please enter a phone number.", 400);
}

if (!isset($subjects[$subject])) {
    reply(false, "Please choose a subject.", 400);
}

if (strlen($message) < 10) {
    reply(false, "Please write a short message.", 400);
}

$safeEmail = safeHeaderValue($email);
$subjectLabel = $subjects[$subject];
$safeSubject = safeHeaderValue($subjectLabel);

$body =
    "A parent or guardian sent an enquiry from the Talem Junior School website.\n\n" .
    "Name: " . $name . "\n" .
    "Email: " . $email . "\n" .
    "Phone: " . $phone . "\n" .
    "Subject: " . $subjectLabel . "\n\n" .
    "Message:\n" . $message . "\n";

$headers = [
    "From: " . $fromAddress,
    "Reply-To: " . $safeEmail,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=UTF-8",
    "X-Mailer: PHP/" . phpversion(),
];

$sent = mail($schoolInbox, $safeSubject, $body, implode("\r\n", $headers));

if (!$sent) {
    reply(false, "The enquiry could not be sent. Please call or email the school.", 500);
}

reply(true);
