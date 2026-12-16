const https = require('https');

const USER = 'bluegift';
const TOKEN = 'YBFQWAGRX9GEUAZW40HPMI07EQQKIXUA';

const phpContent = `<?php
header('Content-Type: text/plain');
$zipPath = __DIR__ . '/site_deploy.zip';
if (!file_exists($zipPath)) {
    die("ZIP_NOT_FOUND");
}
$zip = new ZipArchive();
if ($zip->open($zipPath) === TRUE) {
    $zip->extractTo(__DIR__ . '/');
    $zip->close();
    @unlink($zipPath);
    echo "EXTRACTION_COMPLETE";
} else {
    echo "EXTRACTION_FAILED";
}
`;

const postBody = new URLSearchParams({
  dir: 'public_html',
  file: 'unzipper.php',
  content: phpContent
}).toString();

const req = https.request({
  hostname: 'bluegifthosting.com',
  port: 2083,
  path: '/execute/Fileman/save_file_content',
  method: 'POST',
  rejectUnauthorized: false,
  headers: {
    'Authorization': `cpanel ${USER}:${TOKEN}`,
    'Content-Type': 'application/x-www-form-urlencoded',
    'Content-Length': Buffer.byteLength(postBody)
  }
}, res => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log('Result:', data);
  });
});

req.on('error', console.error);
req.write(postBody);
req.end();
