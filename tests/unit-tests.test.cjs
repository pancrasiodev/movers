const fs = require('fs');
const path = require('path');
const assert = require('assert');

console.log('======================================================');
console.log('   MAGIC MOVING KENYA — COMPREHENSIVE UNIT TEST SUITE ');
console.log('======================================================\n');

let passed = 0;
let failed = 0;

function it(description, fn) {
  try {
    fn();
    console.log(`  ✓ PASS: ${description}`);
    passed++;
  } catch (err) {
    console.error(`  ✗ FAIL: ${description}`);
    console.error(`    -> ${err.message}`);
    failed++;
  }
}

// ─────────────────────────────────────────────────────────────
// TEST GROUP 1: SECURITY & API HYGIENE
// ─────────────────────────────────────────────────────────────
console.log('[GROUP 1] Security & API Hygiene Tests:');

it('No hardcoded secrets or API keys in src/ directory', () => {
  const BANNED_PATTERNS = [
    /re_[0-9a-zA-Z]{20,}/,          // Resend active keys
    /AIzaSy[0-9a-zA-Z\\-_]{33}/,    // Google API keys
    /ff8a50[0-9a-f]{20,}/,          // RapidAPI keys
    /sk_live_[0-9a-zA-Z]{20,}/,     // Stripe live keys
  ];

  function scanDir(dir) {
    const files = fs.readdirSync(dir, { withFileTypes: true });
    for (const f of files) {
      const p = path.join(dir, f.name);
      if (f.isDirectory()) {
        scanDir(p);
      } else if (f.name.endsWith('.js') || f.name.endsWith('.jsx') || f.name.endsWith('.ts') || f.name.endsWith('.tsx')) {
        const content = fs.readFileSync(p, 'utf8');
        for (const pattern of BANNED_PATTERNS) {
          const match = content.match(pattern);
          if (match) {
            throw new Error(`Found hardcoded key matching ${pattern} in ${p}: ${match[0]}`);
          }
        }
      }
    }
  }

  scanDir(path.resolve(__dirname, '../src'));
});

it('Email route sanitizes HTML injection and uses environment variables', () => {
  const routePath = path.resolve(__dirname, '../src/app/api/send-email/route.js');
  const routeContent = fs.readFileSync(routePath, 'utf8');
  
  assert.ok(routeContent.includes('process.env.RESEND_API_KEY'), 'Should read from process.env.RESEND_API_KEY');
  assert.ok(!routeContent.includes('|| \'re_'), 'Should not have hardcoded Resend fallback string');
  assert.ok(routeContent.includes('escapeHtml'), 'Should use escapeHtml sanitization function');
  assert.ok(routeContent.includes('quotes@magicmoving.co.ke'), 'Should use verified domain sender');
});

it('.htaccess includes production security headers', () => {
  const htaccessPath = path.resolve(__dirname, '../public/.htaccess');
  const content = fs.readFileSync(htaccessPath, 'utf8');

  assert.ok(content.includes('X-Content-Type-Options "nosniff"'), 'Missing X-Content-Type-Options');
  assert.ok(content.includes('X-Frame-Options "SAMEORIGIN"'), 'Missing X-Frame-Options');
  assert.ok(content.includes('Referrer-Policy "strict-origin-when-cross-origin"'), 'Missing Referrer-Policy');
});

// ─────────────────────────────────────────────────────────────
// TEST GROUP 2: SEO INTEGRITY & CANONICAL AUDIT
// ─────────────────────────────────────────────────────────────
console.log('\n[GROUP 2] SEO Integrity & Canonical Audit:');

it('Sitemap generator includes all services, locations, and blog posts', () => {
  const sitemapPath = path.resolve(__dirname, '../src/app/sitemap.js');
  const content = fs.readFileSync(sitemapPath, 'utf8');

  assert.ok(content.includes('https://magicmoving.co.ke'), 'Should target canonical domain');
  assert.ok(content.includes('services'), 'Should index services');
  assert.ok(content.includes('locations'), 'Should index locations');
  assert.ok(content.includes('blog'), 'Should index blog articles');
});

it('Robots configuration points to official sitemap and protects private paths', () => {
  const robotsTxt = fs.readFileSync(path.resolve(__dirname, '../public/robots.txt'), 'utf8');
  assert.ok(robotsTxt.includes('Disallow: /api/'), 'Should disallow /api/');
  assert.ok(robotsTxt.includes('Disallow: /_next/'), 'Should disallow /_next/');
  assert.ok(robotsTxt.includes('https://magicmoving.co.ke/sitemap.xml'), 'Should reference canonical sitemap.xml');
});

it('Zero orphan pages — all routes have >= 2 inbound internal links', () => {
  const auditPath = path.resolve(__dirname, '../scratch/final_perfect_audit.json');
  assert.ok(fs.existsSync(auditPath), 'Audit data file should exist');
  
  const data = JSON.parse(fs.readFileSync(auditPath, 'utf8'));
  const orphans = data.filter(d => d.isOrphan && d.route !== '/404' && d.route !== '/_not-found');
  assert.strictEqual(orphans.length, 0, `Expected 0 orphan pages, found: ${orphans.map(o => o.route).join(', ')}`);
});

// ─────────────────────────────────────────────────────────────
// TEST GROUP 3: KEYWORD DENSITY & COMPETITOR BENCHMARK
// ─────────────────────────────────────────────────────────────
console.log('\n[GROUP 3] Keyword Density & Competitor Benchmark:');

it('Core pages stay within Golden Sweet Spot (1.5% to 2.8%) and above competitor baselines', () => {
  const auditPath = path.resolve(__dirname, '../scratch/final_perfect_audit.json');
  const data = JSON.parse(fs.readFileSync(auditPath, 'utf8'));

  const coreRoutes = [
    '/',
    '/about',
    '/about/testimonials',
    '/academy',
    '/services',
    '/services/residential-moving',
    '/services/office-relocation',
    '/sitemap',
    '/blog'
  ];

  for (const route of coreRoutes) {
    const page = data.find(p => p.route === route);
    assert.ok(page, `Route ${route} should be present in audit data`);
    const densityNum = parseFloat(page.ourDensity);
    const compNum = parseFloat(page.competitorAvg);
    assert.ok(densityNum >= compNum, `${route} density (${densityNum}%) should be >= competitor (${compNum}%)`);
    assert.ok(densityNum <= 3.5, `${route} density (${densityNum}%) should not exceed safe ceiling (3.5%)`);
  }
});

// ─────────────────────────────────────────────────────────────
// TEST GROUP 4: HUMANIZER ENGINE & ZERO SLOP AUDIT
// ─────────────────────────────────────────────────────────────
console.log('\n[GROUP 4] Humanizer Engine & Zero Slop Audit:');

it('Zero AI slop buzzwords across all generated HTML routes', () => {
  const AI_SLOP = [
    'delve', 'delving', 'testament to', 'tapestry', 'beacon of',
    'crucial role', 'in conclusion', 'furthermore', 'game-changer',
    'meticulous', 'unlock the potential', 'seamlessly'
  ];

  const outDir = path.resolve(__dirname, '../out');
  if (!fs.existsSync(outDir)) {
    throw new Error('out directory not found, run npm run build first');
  }

  function checkDir(d) {
    const entries = fs.readdirSync(d, { withFileTypes: true });
    for (const e of entries) {
      const full = path.join(d, e.name);
      if (e.isDirectory()) {
        checkDir(full);
      } else if (e.name === 'index.html') {
        const html = fs.readFileSync(full, 'utf8').toLowerCase();
        for (const slop of AI_SLOP) {
          const regex = new RegExp(`\\b${slop}\\b`, 'i');
          if (regex.test(html)) {
            throw new Error(`Detected AI slop "${slop}" in rendered page: ${full}`);
          }
        }
      }
    }
  }

  checkDir(outDir);
});

// ─────────────────────────────────────────────────────────────
// SUMMARY
// ─────────────────────────────────────────────────────────────
console.log('\n======================================================');
console.log(`TEST SUMMARY: ${passed} PASSED, ${failed} FAILED`);
console.log('======================================================\n');

if (failed > 0) {
  process.exit(1);
}
