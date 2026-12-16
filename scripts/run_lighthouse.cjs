const http = require('http');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const mime = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml',
  '.txt': 'text/plain'
};

const server = http.createServer((req, res) => {
  let reqPath = decodeURI(req.url.split('?')[0]);
  if (reqPath.endsWith('/')) reqPath += 'index.html';
  let filePath = path.join(process.cwd(), 'out', reqPath);

  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }

  if (!fs.existsSync(filePath)) {
    filePath = path.join(process.cwd(), 'out', '404.html');
  }

  if (fs.existsSync(filePath)) {
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': mime[ext] || 'application/octet-stream',
      'Cache-Control': 'public, max-age=31536000, immutable'
    });
    fs.createReadStream(filePath).pipe(res);
  } else {
    res.writeHead(404);
    res.end('Not Found');
  }
});

server.listen(5050, () => {
  console.log('Serving production out/ on http://localhost:5050');
  try {
    const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
    process.env.CHROME_PATH = chromePath;

    console.log('Running Google Lighthouse Mobile audit...');
    execSync('npx lighthouse http://localhost:5050/ --chrome-flags="--headless=new --no-sandbox" --output=json --output-path=lighthouse-mobile.json --only-categories=performance,accessibility,best-practices,seo --quiet', { stdio: 'inherit' });

    const report = JSON.parse(fs.readFileSync('lighthouse-mobile.json', 'utf8'));
    const categories = report.categories;
    const audits = report.audits;

    console.log('\n====================================');
    console.log('GOOGLE LIGHTHOUSE AUDIT RESULTS (MOBILE)');
    console.log('====================================');
    console.log(`Performance:    ${Math.round(categories.performance.score * 100)} / 100`);
    console.log(`Accessibility:  ${Math.round(categories.accessibility.score * 100)} / 100`);
    console.log(`Best Practices: ${Math.round(categories['best-practices'].score * 100)} / 100`);
    console.log(`SEO:            ${Math.round(categories.seo.score * 100)} / 100`);
    console.log('------------------------------------');
    console.log(`FCP (First Contentful Paint):  ${audits['first-contentful-paint'].displayValue}`);
    console.log(`LCP (Largest Contentful Paint): ${audits['largest-contentful-paint'].displayValue}`);
    console.log(`TBT (Total Blocking Time):     ${audits['total-blocking-time'].displayValue}`);
    console.log(`CLS (Cumulative Layout Shift): ${audits['cumulative-layout-shift'].displayValue}`);
    console.log(`Speed Index:                   ${audits['speed-index'].displayValue}`);
    console.log('====================================\n');

  } catch (err) {
    console.error('Lighthouse run error:', err);
  } finally {
    server.close(() => process.exit(0));
  }
});
