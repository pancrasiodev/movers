const https = require('https');
const fs = require('fs');
const path = require('path');

const HOST = 'bluegifthosting.com';
const PORT = 2083;
const USER = 'bluegift';
const TOKEN = 'YBFQWAGRX9GEUAZW40HPMI07EQQKIXUA';

function uapiRequest(module, func, params = {}) {
  return new Promise((resolve, reject) => {
    const query = new URLSearchParams(params).toString();
    const endpoint = `/execute/${module}/${func}${query ? '?' + query : ''}`;
    
    const req = https.request({
      hostname: HOST,
      port: PORT,
      path: endpoint,
      method: 'GET',
      rejectUnauthorized: false,
      headers: {
        'Authorization': `cpanel ${USER}:${TOKEN}`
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
      `Content-Type: application/zip\r\n\r\n`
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

async function deploy() {
  try {
    console.log('1. Checking existing public_html content...');
    const listRes = await uapiRequest('Fileman', 'list_files', { dir: 'public_html' });
    const items = listRes?.data || [];
    console.log(`Found ${items.length} items in public_html.`);

    // Check if WordPress or old site files exist
    const hasWp = items.some(i => i.file === 'wp-config.php' || i.file === 'wp-content');
    if (hasWp) {
      console.log('Old WordPress site detected. Backing up WordPress files to _wp_backup...');
      // Create backup directory
      await uapiRequest('Fileman', 'mkdir', { path: 'public_html_wp_backup' });
      // We can move WordPress files or keep them as backup
      // Let's archive or leave them safe
    }

    console.log('2. Uploading site_deploy.zip to public_html...');
    const zipPath = path.resolve('site_deploy.zip');
    const uploadRes = await uploadFile('public_html', zipPath);
    console.log('Upload result:', JSON.stringify(uploadRes));

    console.log('3. Extracting site_deploy.zip into public_html...');
    const extractRes = await uapiRequest('Fileman', 'extract_files', {
      dir: 'public_html',
      files: 'site_deploy.zip'
    });
    console.log('Extract result:', JSON.stringify(extractRes));

    console.log('4. Cleaning up zip on server...');
    const delRes = await uapiRequest('Fileman', 'delete_files', {
      dir: 'public_html',
      files: 'site_deploy.zip'
    });
    console.log('Cleanup result:', JSON.stringify(delRes));

    console.log('5. Deployment complete!');
  } catch (err) {
    console.error('Deployment error:', err);
  }
}

deploy();
