const https = require('https');
const fs = require('fs');
const path = require('path');

const HOST = 'bluegifthosting.com';
const PORT = 2083;
const USER = 'bluegift';
const TOKEN = 'YBFQWAGRX9GEUAZW40HPMI07EQQKIXUA';

function saveFile(remoteDir, remoteFileName, content) {
  return new Promise((resolve, reject) => {
    const postBody = new URLSearchParams({
      dir: remoteDir,
      file: remoteFileName,
      content: content
    }).toString();

    const req = https.request({
      hostname: HOST,
      port: PORT,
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
      res.on('end', () => resolve(JSON.parse(data)));
    });
    req.on('error', reject);
    req.write(postBody);
    req.end();
  });
}

function uploadFile(remoteDir, localFilePath) {
  return new Promise((resolve, reject) => {
    const boundary = '----WebKitFormBoundary' + Math.random().toString(36).substring(2);
    const fileName = path.basename(localFilePath);
    const fileStats = fs.statSync(localFilePath);

    const postHeader = Buffer.from(
      `--${boundary}\r\n` +
      `Content-Disposition: form-data; name="dir"\r\n\r\n` +
      `${remoteDir}\r\n` +
      `--${boundary}\r\n` +
      `Content-Disposition: form-data; name="overwrite"\r\n\r\n` +
      `1\r\n` +
      `--${boundary}\r\n` +
      `Content-Disposition: form-data; name="file-1"; filename="${fileName}"\r\n` +
      `Content-Type: application/gzip\r\n\r\n`
    );

    const postFooter = Buffer.from(`\r\n--${boundary}--\r\n`);
    const totalSize = postHeader.length + fileStats.size + postFooter.length;

    console.log(`Starting upload of ${fileName} (${(fileStats.size / (1024 * 1024)).toFixed(2)} MB)...`);

    const req = https.request({
      hostname: HOST,
      port: PORT,
      path: `/execute/Fileman/upload_files`,
      method: 'POST',
      rejectUnauthorized: false,
      headers: {
        'Authorization': `cpanel ${USER}:${TOKEN}`,
        'Content-Type': `multipart/form-data; boundary=${boundary}`,
        'Content-Length': totalSize
      }
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          resolve(data);
        }
      });
    });

    req.on('error', reject);
    req.write(postHeader);

    const readStream = fs.createReadStream(localFilePath);
    let uploadedBytes = 0;
    let lastLog = 0;

    readStream.on('data', chunk => {
      uploadedBytes += chunk.length;
      const now = Date.now();
      if (now - lastLog > 3000) {
        console.log(`Uploaded ${(uploadedBytes / (1024 * 1024)).toFixed(2)} MB / ${(fileStats.size / (1024 * 1024)).toFixed(2)} MB (${((uploadedBytes/fileStats.size)*100).toFixed(1)}%)`);
        lastLog = now;
      }
    });

    readStream.pipe(req, { end: false });
    readStream.on('end', () => {
      req.end(postFooter);
    });
  });
}

function triggerUrl(urlPath) {
  return new Promise((resolve, reject) => {
    https.get({
      hostname: HOST,
      port: 443,
      path: urlPath,
      rejectUnauthorized: false
    }, res => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => resolve({ status: res.statusCode, body: data }));
    }).on('error', reject);
  });
}

async function run() {
  console.log('1. Uploading deploy orchestrator PHP script...');
  const phpCode = fs.readFileSync(path.join(__dirname, 'deploy_orchestrator.php'), 'utf8');
  await saveFile('public_html', 'deploy.php', phpCode);
  console.log('deploy.php saved successfully.');

  console.log('2. Uploading site_deploy.tar.gz...');
  const tarPath = path.resolve('site_deploy.tar.gz');
  const uploadRes = await uploadFile('public_html', tarPath);
  console.log('Upload result:', JSON.stringify(uploadRes));

  console.log('3. Triggering extraction via https://bluegifthosting.com/deploy.php ...');
  const trigRes = await triggerUrl('/deploy.php');
  console.log('Deploy PHP output:\n', trigRes.body);

  console.log('4. Removing deploy.php and unzipper.php for security...');
  await saveFile('public_html', 'deploy.php', '<?php // done ?>');
  await saveFile('public_html', 'unzipper.php', '<?php // done ?>');

  console.log('5. Testing live site...');
  const homeRes = await triggerUrl('/');
  console.log('Live Homepage HTTP status:', homeRes.status);
  console.log('Homepage snippet:\n', homeRes.body.slice(0, 300));
}

run().catch(console.error);
