<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');
header('Content-Type: application/json; charset=UTF-8');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method Not Allowed']);
    exit;
}

// Destination email address
$toEmail = 'info@magicmoving.co.ke';
$fromEmail = 'no-reply@magicmoving.co.ke';

// Parse incoming payload (supports both JSON body and standard form post)
$inputRaw = file_get_contents('php://input');
$data = json_decode($inputRaw, true);
if (!$data && !empty($_POST)) {
    $data = $_POST;
}

if (!$data) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'No submission data received']);
    exit;
}

// Sanitize fields
function clean($val) {
    if (is_array($val)) {
        return implode(', ', array_map('clean', $val));
    }
    return htmlspecialchars(trim((string)$val), ENT_QUOTES, 'UTF-8');
}

$type = clean($data['type'] ?? 'Quote Request');
$fullName = clean($data['fullName'] ?? $data['name'] ?? 'Not Provided');
$phone = clean($data['phone'] ?? $data['whatsapp'] ?? 'Not Provided');
$email = clean($data['email'] ?? 'Not Provided');
$service = clean($data['service'] ?? 'Residential Moving');
$moveSize = clean($data['moveSize'] ?? $data['size'] ?? '');
$cbmVolume = clean($data['cbmVolume'] ?? $data['cbm'] ?? '');
$pickupLocation = clean($data['pickupLocation'] ?? $data['from'] ?? '');
$destLocation = clean($data['destLocation'] ?? $data['to'] ?? '');
$pickupFloor = clean($data['pickupFloor'] ?? '');
$destFloor = clean($data['destFloor'] ?? '');
$moveDate = clean($data['moveDate'] ?? $data['date'] ?? '');
$timeSlot = clean($data['timeSlot'] ?? $data['time'] ?? '');
$estimatedCost = clean($data['estimatedCost'] ?? $data['priceEstimate'] ?? '');
$extras = clean($data['extras'] ?? '');
$message = clean($data['message'] ?? $data['notes'] ?? '');
$timestamp = date('Y-m-d H:i:s T');
$clientIp = $_SERVER['REMOTE_ADDR'] ?? 'Unknown';

// Build Subject
$subject = "[New Lead] {$type} from {$fullName} - {$phone}";

// Build Responsive HTML Email Body
$htmlBody = '
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; background: #0b0f17; color: #ffffff; padding: 20px; }
  .card { max-width: 600px; margin: 0 auto; background: #131b28; border: 1px solid #1e293b; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.5); }
  .header { background: #0180D4; padding: 24px 30px; text-align: left; }
  .header h1 { margin: 0; font-size: 20px; font-weight: 700; color: #ffffff; letter-spacing: -0.02em; }
  .header p { margin: 4px 0 0; font-size: 13px; color: rgba(255,255,255,0.85); }
  .body-content { padding: 30px; color: #e2e8f0; font-size: 14px; line-height: 1.6; }
  .badge { display: inline-block; background: #FF5000; color: #ffffff; font-weight: 700; font-size: 11px; padding: 4px 10px; border-radius: 9999px; text-transform: uppercase; margin-bottom: 16px; }
  .grid-table { width: 100%; border-collapse: collapse; margin: 16px 0; }
  .grid-table td { padding: 10px 12px; border-bottom: 1px solid #1e293b; font-size: 13.5px; }
  .grid-table td.lbl { color: #94a3b8; width: 38%; font-weight: 600; }
  .grid-table td.val { color: #ffffff; font-weight: 500; }
  .highlight-price { font-size: 18px; color: #38bdf8; font-weight: 700; }
  .whatsapp-btn { display: inline-block; background: #25D366; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 9999px; font-weight: 700; font-size: 14px; margin-top: 20px; }
  .footer { padding: 18px 30px; background: #0d121c; border-top: 1px solid #1e293b; font-size: 11.5px; color: #64748b; text-align: center; }
</style>
</head>
<body>
  <div class="card">
    <div class="header">
      <h1>MAGIC MOVERS KENYA</h1>
      <p>Instant Dispatch & Relocation Lead Notification</p>
    </div>
    <div class="body-content">
      <span class="badge">' . $type . '</span>
      <h2 style="margin: 0 0 10px; color: #ffffff; font-size: 18px;">Customer: ' . $fullName . '</h2>

      <table class="grid-table">
        <tr><td class="lbl">Phone / WhatsApp:</td><td class="val"><strong style="color: #25D366;">' . $phone . '</strong></td></tr>
        <tr><td class="lbl">Email:</td><td class="val">' . $email . '</td></tr>
        ' . ($service ? '<tr><td class="lbl">Service:</td><td class="val">' . $service . '</td></tr>' : '') . '
        ' . ($moveSize ? '<tr><td class="lbl">Move Size:</td><td class="val">' . $moveSize . '</td></tr>' : '') . '
        ' . ($cbmVolume ? '<tr><td class="lbl">Volume (CBM):</td><td class="val">' . $cbmVolume . ' CBM (@ KES 1,200/CBM)</td></tr>' : '') . '
        ' . ($pickupLocation ? '<tr><td class="lbl">Pickup Location:</td><td class="val">' . $pickupLocation . ($pickupFloor ? ' (' . $pickupFloor . ')' : '') . '</td></tr>' : '') . '
        ' . ($destLocation ? '<tr><td class="lbl">Delivery Location:</td><td class="val">' . $destLocation . ($destFloor ? ' (' . $destFloor . ')' : '') . '</td></tr>' : '') . '
        ' . ($moveDate ? '<tr><td class="lbl">Move Date:</td><td class="val">' . $moveDate . '</td></tr>' : '') . '
        ' . ($timeSlot ? '<tr><td class="lbl">Preferred Window:</td><td class="val">' . $timeSlot . '</td></tr>' : '') . '
        ' . ($extras ? '<tr><td class="lbl">Extras Selected:</td><td class="val">' . $extras . '</td></tr>' : '') . '
        ' . ($estimatedCost ? '<tr><td class="lbl">Estimated Price:</td><td class="val"><span class="highlight-price">' . $estimatedCost . '</span></td></tr>' : '') . '
        ' . ($message ? '<tr><td class="lbl">Message / Notes:</td><td class="val">' . nl2br($message) . '</td></tr>' : '') . '
      </table>

      <div style="text-align: center; margin-top: 20px;">
        <table role="presentation" border="0" cellpadding="0" cellspacing="0" style="margin: 0 auto; border-collapse: separate;">
          <tr>
            <td align="center" bgcolor="#25D366" style="background-color: #25D366; border-radius: 9999px; padding: 12px 24px; text-align: center;">
              <a href="https://wa.me/' . preg_replace('/[^0-9]/', '', $phone) . '" target="_blank" class="whatsapp-btn" style="color: #FFFFFF !important; text-decoration: none !important; font-weight: 700; font-size: 14px; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif; display: inline-block;">
                <font color="#FFFFFF" style="color: #FFFFFF !important;"><span style="color: #FFFFFF !important; font-weight: 700;">💬 Chat with Client on WhatsApp</span></font>
              </a>
            </td>
          </tr>
        </table>
      </div>
    </div>
    <div class="footer">
      Submission received at ' . $timestamp . ' | IP: ' . $clientIp . '<br>
      Magic Movers Kenya · Community Center, Opp. Quickmart, Bumbani Rd, Nairobi · Phone: +254 728 159 980
    </div>
  </div>
</body>
</html>
';

// Build Client Confirmation HTML (Inspo Email Template)
$firstName = ($fullName !== 'Not Provided' && !empty($fullName)) ? explode(' ', $fullName)[0] : 'there';

$clientHtmlBody = '
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<style>
  body { margin: 0; padding: 36px 14px; background-color: #EEF4FA; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
  .card { max-width: 580px; margin: 0 auto; background: #FFFFFF; border-radius: 28px; overflow: hidden; box-shadow: 0 16px 40px rgba(7, 32, 66, 0.08); }
  .hdr { background: #0180D4; padding: 48px 36px 42px; text-align: left; color: #FFFFFF; }
  .badge { display: inline-block; background: rgba(255,255,255,0.22); color: #FFFFFF; font-size: 11px; font-weight: 700; text-transform: uppercase; padding: 5px 14px; border-radius: 9999px; letter-spacing: 0.06em; margin-bottom: 18px; }
  .title { margin: 0 0 12px; font-size: 34px; font-weight: 700; letter-spacing: -0.03em; line-height: 1.15; color: #FFFFFF; }
  .sub { margin: 0; font-size: 15px; line-height: 1.55; color: rgba(255, 255, 255, 0.94); font-weight: 400; max-width: 460px; }
  .body { padding: 38px 36px 30px; }
  .h2 { font-size: 19px; font-weight: 700; color: #072042; margin: 0 0 18px; letter-spacing: -0.01em; }
  .bullet { display: flex; margin-bottom: 16px; font-size: 14.5px; line-height: 1.55; color: #334155; }
  .bullet span { color: #0180D4; font-size: 18px; font-weight: 700; margin-right: 12px; line-height: 1; }
  .summary { background: #F0F7FF; border: 1px solid #D6E8FA; border-radius: 18px; padding: 22px 24px; margin-bottom: 32px; }
  .sum-tbl { width: 100%; border-collapse: collapse; font-size: 13.5px; }
  .sum-tbl td { padding: 6px 0; border-bottom: 1px solid rgba(1, 128, 212, 0.08); }
  .sum-lbl { color: #64748B; width: 36%; font-weight: 500; }
  .sum-val { color: #072042; font-weight: 600; }
  .cta-btn { display: block; width: 100%; box-sizing: border-box; background: #0180D4; color: #FFFFFF !important; font-size: 15.5px; font-weight: 700; padding: 15px 24px; border-radius: 12px; text-decoration: none !important; text-align: center; }
  .ftr { padding: 24px 36px 30px; background: #F8FAFC; border-top: 1px solid #E2E8F0; text-align: center; color: #64748B; font-size: 12px; line-height: 1.6; }
</style>
</head>
<body>
  <div class="card">
    <div class="hdr">
      <div class="badge">Booking Received</div>
      <h1 class="title">Hello ' . $firstName . '</h1>
      <p class="sub">We have received your relocation details. Our dedicated Nairobi operations team is reviewing your schedule and preparing your custom moving plan.</p>
    </div>
    <div class="body">
      <h2 class="h2">What happens next:</h2>
      <div class="bullet"><span>•</span><div><strong style="color: #072042;">Dedicated Move Coordinator:</strong> We assign a coordinator to verify your route, parking access, and packing requirements.</div></div>
      <div class="bullet"><span>•</span><div><strong style="color: #072042;">Binding Upfront Pricing:</strong> You get a clear, transparent quote with zero surprise staircase fees or hidden moving-day surcharges.</div></div>
      <div class="bullet"><span>•</span><div><strong style="color: #072042;">White-Glove Preparation:</strong> Our certified moving crew arrives with double-walled boxes, wardrobe hanging cartons, bubble wrap, and quilted furniture blankets.</div></div>

      <div class="summary">
        <h3 style="font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; color: #0180D4; margin: 0 0 14px;">Your Move Overview</h3>
        <table class="sum-tbl">
          ' . ($service ? '<tr><td class="sum-lbl">Service:</td><td class="sum-val">' . $service . '</td></tr>' : '') . '
          ' . ($moveSize ? '<tr><td class="sum-lbl">Move Size:</td><td class="sum-val">' . $moveSize . '</td></tr>' : '') . '
          ' . ($cbmVolume ? '<tr><td class="sum-lbl">Est. Volume:</td><td class="sum-val">' . $cbmVolume . ' CBM</td></tr>' : '') . '
          ' . ($pickupLocation ? '<tr><td class="sum-lbl">Pickup Location:</td><td class="sum-val">' . $pickupLocation . ($pickupFloor ? ' (' . $pickupFloor . ')' : '') . '</td></tr>' : '') . '
          ' . ($destLocation ? '<tr><td class="sum-lbl">Delivery Location:</td><td class="sum-val">' . $destLocation . ($destFloor ? ' (' . $destFloor . ')' : '') . '</td></tr>' : '') . '
          ' . ($moveDate ? '<tr><td class="sum-lbl">Scheduled Date:</td><td class="sum-val">' . $moveDate . ($timeSlot ? ' (' . $timeSlot . ')' : '') . '</td></tr>' : '') . '
          ' . ($extras ? '<tr><td class="sum-lbl">Packing Extras:</td><td class="sum-val">' . $extras . '</td></tr>' : '') . '
          ' . ($estimatedCost ? '<tr><td class="sum-lbl">Est. Price:</td><td class="sum-val" style="color: #059669; font-weight: 700;">' . $estimatedCost . '</td></tr>' : '') . '
          ' . ($message ? '<tr><td class="sum-lbl">Special Notes:</td><td class="sum-val">' . nl2br($message) . '</td></tr>' : '') . '
        </table>
      </div>

      <h2 class="h2">Why moving with us is smooth &amp; dependable:</h2>
      <div class="bullet"><span>•</span><div><strong>100% Goods-in-Transit Protection:</strong> Every single item is protected by comprehensive transit insurance from load to room setup.</div></div>
      <div class="bullet"><span>•</span><div><strong>Full Disassembly &amp; Assembly:</strong> We assemble beds, mount TVs, position sofas, and unpack kitchenware into your designated cupboards.</div></div>
      <div class="bullet"><span>•</span><div><strong>Punctual &amp; Courteous:</strong> 98% verified on-time arrival rate with background-checked, polite moving professionals.</div></div>

      <div style="text-align: center; margin: 28px 0 20px;">
        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse: separate; margin: 0 auto; max-width: 440px;">
          <tr>
            <td align="center" bgcolor="#0180D4" style="background-color: #0180D4; border-radius: 12px; text-align: center; padding: 0;">
              <a href="mailto:info@magicmoving.co.ke" class="cta-btn" style="display: block; width: 100%; box-sizing: border-box; background-color: #0180D4; color: #FFFFFF !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif; font-size: 15.5px; font-weight: 700; padding: 15px 24px; text-decoration: none !important; text-align: center; border-radius: 12px; line-height: 1.25;">
                <font color="#FFFFFF" style="color: #FFFFFF !important;"><span style="color: #FFFFFF !important; text-decoration: none !important; font-weight: 700; font-size: 15.5px;">Contact Move Coordinator &rarr;</span></font>
              </a>
            </td>
          </tr>
        </table>
      </div>
      <p style="text-align: center; margin: 0; font-size: 13.5px; color: #64748B;">Need immediate assistance or schedule adjustments? Call us 24/7 at <strong style="color: #072042;">+254 728 159 980</strong></p>
    </div>
    <div class="ftr">
      <strong style="color: #072042;">Magic Movers Kenya</strong> · Premier Moving &amp; Storage Solutions<br>
      Community Center, Opp. Quickmart, Bumbani Rd, Nairobi · Phone: +254 728 159 980 · Email: info@magicmoving.co.ke
    </div>
  </div>
</body>
</html>
';

// Setup email headers
$headers = [];
$headers[] = 'MIME-Version: 1.0';
$headers[] = 'Content-type: text/html; charset=UTF-8';
$headers[] = 'From: Magic Movers Leads <' . $fromEmail . '>';
if (filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $headers[] = 'Reply-To: ' . $email;
} else {
    $headers[] = 'Reply-To: ' . $toEmail;
}
$headers[] = 'X-Mailer: PHP/' . phpversion();

// 1. Dispatch Admin Notification via cPanel Webmail (info@magicmoving.co.ke)
$mailSent = @mail($toEmail, $subject, $htmlBody, implode("\r\n", $headers), "-f" . $fromEmail);
if (!$mailSent) {
    $mailSent = @mail($toEmail, $subject, $htmlBody, implode("\r\n", $headers));
}

// 2. Dispatch Confirmation to Client if email provided
$clientSent = false;
if (filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $clientHeaders = [];
    $clientHeaders[] = 'MIME-Version: 1.0';
    $clientHeaders[] = 'Content-type: text/html; charset=UTF-8';
    $clientHeaders[] = 'From: Magic Movers <quotes@magicmoving.co.ke>';
    $clientHeaders[] = 'Reply-To: ' . $toEmail;
    $clientHeaders[] = 'X-Mailer: PHP/' . phpversion();
    $clientSubject = "We've received your booking request - Magic Movers Kenya";
    $clientSent = @mail($email, $clientSubject, $clientHtmlBody, implode("\r\n", $clientHeaders), "-f" . $fromEmail);
}

// 3. Secondary backup dispatch via Resend API
$resendApiKey = getenv('RESEND_API_KEY') ?: '';
$adminResendCode = 0;
$clientResendCode = 0;
if (function_exists('curl_init') && !empty($resendApiKey)) {
    // Admin payload
    $resendPayload = json_encode([
        'from' => 'Magic Movers <quotes@magicmoving.co.ke>',
        'to' => ['info@magicmoving.co.ke', 'pancrasiom2@gmail.com'],
        'reply_to' => filter_var($email, FILTER_VALIDATE_EMAIL) ? $email : 'info@magicmoving.co.ke',
        'subject' => $subject,
        'html' => $htmlBody,
    ]);
    $ch = curl_init('https://api.resend.com/emails');
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, $resendPayload);
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'Authorization: Bearer ' . $resendApiKey,
        'Content-Type: application/json',
    ]);
    curl_setopt($ch, CURLOPT_TIMEOUT, 10);
    curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
    curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, 0);
    $resendResponse = curl_exec($ch);
    $adminResendCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    if ($adminResendCode >= 200 && $adminResendCode < 300) {
        $mailSent = true;
    }

    // Client confirmation payload via Resend
    if (filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $clientResendPayload = json_encode([
            'from' => 'Magic Movers <quotes@magicmoving.co.ke>',
            'to' => [$email],
            'reply_to' => 'info@magicmoving.co.ke',
            'subject' => "We've received your booking request - Magic Movers Kenya",
            'html' => $clientHtmlBody,
        ]);
        $ch2 = curl_init('https://api.resend.com/emails');
        curl_setopt($ch2, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch2, CURLOPT_POST, true);
        curl_setopt($ch2, CURLOPT_POSTFIELDS, $clientResendPayload);
        curl_setopt($ch2, CURLOPT_HTTPHEADER, [
            'Authorization: Bearer ' . $resendApiKey,
            'Content-Type: application/json',
        ]);
        curl_setopt($ch2, CURLOPT_TIMEOUT, 10);
        curl_setopt($ch2, CURLOPT_SSL_VERIFYPEER, false);
        curl_setopt($ch2, CURLOPT_SSL_VERIFYHOST, 0);
        $clientResendResponse = curl_exec($ch2);
        $clientResendCode = curl_getinfo($ch2, CURLINFO_HTTP_CODE);
        curl_close($ch2);
        if ($clientResendCode >= 200 && $clientResendCode < 300) {
            $clientSent = true;
        }
    }
}

// Fail-safe backup: Log submission to leads file so no lead is ever lost
$logDir = __DIR__ . '/leads';
if (!is_dir($logDir)) {
    @mkdir($logDir, 0755, true);
}
$logEntry = [
    'timestamp' => $timestamp,
    'type' => $type,
    'name' => $fullName,
    'phone' => $phone,
    'email' => $email,
    'service' => $service,
    'moveSize' => $moveSize,
    'cbmVolume' => $cbmVolume,
    'from' => $pickupLocation,
    'to' => $destLocation,
    'date' => $moveDate,
    'time' => $timeSlot,
    'price' => $estimatedCost,
    'extras' => $extras,
    'message' => $message,
    'ip' => $clientIp,
    'mailSent' => $mailSent ? true : false,
];
@file_put_contents(
    $logDir . '/leads_' . date('Y-m') . '.jsonl',
    json_encode($logEntry) . "\n",
    FILE_APPEND | LOCK_EX
);

echo json_encode([
    'success' => true,
    'mailSent' => ($adminResendCode >= 200 && $adminResendCode < 300) || $mailSent,
    'clientSent' => $clientSent,
    'adminCode' => $adminResendCode,
    'clientCode' => $clientResendCode,
    'message' => 'Your inquiry has been submitted successfully. Our dispatch team is processing it.',
]);
