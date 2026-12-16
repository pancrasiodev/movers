const fs = require('fs');
const path = require('path');
const https = require('https');

const fontsDir = path.resolve('public/fonts');
if (!fs.existsSync(fontsDir)) {
  fs.mkdirSync(fontsDir, { recursive: true });
}

function fetchText(url) {
  return new Promise((resolve, reject) => {
    https.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    }, res => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => resolve(data));
      res.on('error', reject);
    });
  });
}

function downloadBinary(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, res => {
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => file.close(resolve));
      file.on('error', reject);
    });
  });
}

async function run() {
  console.log('Fetching Google Fonts stylesheet...');
  const css = await fetchText('https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

  // Match latin font-face blocks
  const blocks = css.split('@font-face');
  let localCss = '';

  for (const block of blocks) {
    if (!block.trim()) continue;
    // Only extract latin subset (standard English text)
    if (!block.includes('/* latin */') && !block.includes('/* latin-ext */')) continue;

    const familyMatch = block.match(/font-family:\s*['"]?([^'";]+)['"]?/);
    const weightMatch = block.match(/font-weight:\s*(\d+)/);
    const urlMatch = block.match(/url\((https:[^)]+)\)/);
    const rangeMatch = block.match(/unicode-range:\s*([^;]+);/);

    if (familyMatch && weightMatch && urlMatch) {
      const family = familyMatch[1].trim();
      const weight = weightMatch[1].trim();
      const remoteUrl = urlMatch[1].trim();
      const isExt = block.includes('/* latin-ext */') ? '-ext' : '';
      const safeName = `${family.toLowerCase().replace(/\s+/g, '-')}-${weight}${isExt}.woff2`;
      const localPath = path.join(fontsDir, safeName);

      if (!fs.existsSync(localPath)) {
        console.log(`Downloading ${safeName}...`);
        await downloadBinary(remoteUrl, localPath);
      }

      localCss += `@font-face {\n  font-family: '${family}';\n  font-style: normal;\n  font-weight: ${weight};\n  font-display: swap;\n  src: url('/fonts/${safeName}') format('woff2');\n  unicode-range: ${rangeMatch ? rangeMatch[1] : 'U+0000-00FF'};\n}\n`;
    }
  }

  fs.writeFileSync('public/fonts/fonts.css', localCss);
  console.log('Self-hosted fonts saved to public/fonts/ and fonts.css generated!');
}

run().catch(console.error);
