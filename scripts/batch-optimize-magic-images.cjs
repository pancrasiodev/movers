const fs = require('fs');
const path = require('path');
const sharp = require(path.resolve('node_modules/sharp'));

const imagesDir = path.resolve('public/images');
const backupDir = path.resolve('public/images/originals-backup');

if (!fs.existsSync(backupDir)) {
  fs.mkdirSync(backupDir, { recursive: true });
}

// Target images used in homepage, services, about, and navigation
const targets = [
  'hero-scenic-magic-lorry.jpg',
  'story-truck-loading.jpg',
  'card-explore-services.jpg',
  'card-moving-academy.jpg',
  'neighborhood-customer-home.jpg',
  'service-office-relocation.jpg',
  'service-crossborder-convoy.jpg',
  'cta-team-collab.jpg',
  'process-residential-truck.jpg',
  'process-crew-wrapping.jpg',
  'about-hero-fleet-crew.jpg',
  'hero-container-hoist-blue.jpg',
  'hero-container-hoist.jpg',
  'team-david.jpg',
  'team-james.jpg',
  'story-craftsman-workshop.jpg',
  'story-academy-craftsman.jpg',
  'story-operations-dispatch.jpg',
  'hero-convoy-sunset-hd.webp',
  'service-commercial-move.webp',
  'overview-residential-move.webp',
  'overview-crates-truck.webp',
  'team-fleet-crew.jpg',
  'map-nairobi-kisumu.jpg'
];

async function optimizeImages() {
  console.log('Starting Magic Movers image optimization & site-feel color grading...');
  let totalOrigBytes = 0;
  let totalNewBytes = 0;

  for (const filename of targets) {
    const srcPath = path.join(imagesDir, filename);
    if (!fs.existsSync(srcPath)) {
      console.log(`Skipping (not found): ${filename}`);
      continue;
    }

    const backupPath = path.join(backupDir, filename);
    if (!fs.existsSync(backupPath)) {
      fs.copyFileSync(srcPath, backupPath);
    }

    const origStat = fs.statSync(backupPath);
    totalOrigBytes += origStat.size;

    const ext = path.extname(filename).toLowerCase();
    const baseName = path.basename(filename, ext);
    const webpPath = path.join(imagesDir, `${baseName}.webp`);

    try {
      // 1. Generate optimized WebP with our site feel edit
      // - Modulate: saturation 1.12 (bring out royal blue & rich tones), brightness 0.98 (moody documentary)
      // - Linear: contrast boost for deep blacks matching #0A0D14
      // - Sharpen: subtle crispness for typography and edges
      await sharp(backupPath)
        .modulate({ brightness: 0.98, saturation: 1.12 })
        .linear(1.06, -5)
        .sharpen({ sigma: 0.8, m1: 0.8, m2: 1.5 })
        .webp({ quality: 80, effort: 6 })
        .toFile(webpPath);

      // 2. Also re-compress the original format in-place (JPG/PNG) so legacy references are equally fast
      if (ext === '.jpg' || ext === '.jpeg') {
        const tempJpg = path.join(imagesDir, `_temp_${filename}`);
        await sharp(backupPath)
          .modulate({ brightness: 0.98, saturation: 1.12 })
          .linear(1.06, -5)
          .sharpen({ sigma: 0.8, m1: 0.8, m2: 1.5 })
          .jpeg({ quality: 82, mozjpeg: true, progressive: true })
          .toFile(tempJpg);

        fs.renameSync(tempJpg, srcPath);
      } else if (ext === '.png') {
        const tempPng = path.join(imagesDir, `_temp_${filename}`);
        await sharp(backupPath)
          .modulate({ brightness: 0.98, saturation: 1.12 })
          .linear(1.06, -5)
          .sharpen({ sigma: 0.8, m1: 0.8, m2: 1.5 })
          .png({ compressionLevel: 9, effort: 8 })
          .toFile(tempPng);

        fs.renameSync(tempPng, srcPath);
      }

      const newStat = fs.statSync(srcPath);
      const webpStat = fs.statSync(webpPath);
      totalNewBytes += newStat.size;

      const origKB = (origStat.size / 1024).toFixed(1);
      const newKB = (newStat.size / 1024).toFixed(1);
      const webpKB = (webpStat.size / 1024).toFixed(1);
      const savings = (((origStat.size - webpStat.size) / origStat.size) * 100).toFixed(0);

      console.log(`✓ ${filename}: ${origKB} KB -> JPG: ${newKB} KB | WebP: ${webpKB} KB (-${savings}%)`);
    } catch (err) {
      console.error(`Error processing ${filename}:`, err.message);
    }
  }

  const origMB = (totalOrigBytes / (1024 * 1024)).toFixed(2);
  const newMB = (totalNewBytes / (1024 * 1024)).toFixed(2);
  const totalSavings = (((totalOrigBytes - totalNewBytes) / totalOrigBytes) * 100).toFixed(0);

  console.log(`\n========================================`);
  console.log(`Optimization Complete!`);
  console.log(`Original Total: ${origMB} MB`);
  console.log(`Optimized Total: ${newMB} MB (-${totalSavings}% bandwidth saved)`);
  console.log(`========================================\n`);
}

optimizeImages();
