import sharp from 'sharp';

async function processImage() {
  const orig = await sharp('public/images/about-hero-ref.png').raw().toBuffer({ resolveWithObject: true });
  const blurred = await sharp('public/images/about-hero-ref.png').blur(35).raw().toBuffer({ resolveWithObject: true });

  const width = orig.info.width;
  const height = orig.info.height;
  const channels = orig.info.channels;
  const out = Buffer.from(orig.data);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let blurWeight = 0;

      // 1. Top nav area (y < 65): smooth blur
      if (y < 65) {
        blurWeight = Math.max(blurWeight, (65 - y) / 65);
      }

      // 2. Cardboard text area (x: 140..500, y: 150..375)
      if (x >= 140 && x <= 500 && y >= 150 && y <= 375) {
        let wX = 1.0;
        if (x < 170) wX = (x - 140) / 30;
        if (x > 460) wX = (500 - x) / 40;

        let wY = 1.0;
        if (y < 170) wY = (y - 150) / 20;
        if (y > 355) wY = (375 - y) / 20;

        blurWeight = Math.max(blurWeight, wX * wY);
      }

      if (blurWeight > 0) {
        const idx = (y * width + x) * channels;
        out[idx] = Math.round(orig.data[idx] * (1 - blurWeight) + blurred.data[idx] * blurWeight);
        out[idx+1] = Math.round(orig.data[idx+1] * (1 - blurWeight) + blurred.data[idx+1] * blurWeight);
        out[idx+2] = Math.round(orig.data[idx+2] * (1 - blurWeight) + blurred.data[idx+2] * blurWeight);
      }
    }
  }

  await sharp(out, { raw: { width, height, channels } })
    .toFile('public/images/about-hero-clean.png');
  console.log('Successfully saved public/images/about-hero-clean.png');
}

processImage().catch(console.error);
