import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const SOURCE_IMAGE = 'C:/Users/pc/.gemini/antigravity/brain/550f73f6-0afd-4113-b148-842245171ec8/.user_uploaded/media_1794851516308_3c96675c.jpg';
const PUBLIC_DIR = 'client/public';

async function generateAllLogoAssets() {
  console.log('Generating high-end luxury AETHER logo suite from user master artwork...');

  // Copy raw master 1024x1024
  await sharp(SOURCE_IMAGE)
    .png({ quality: 100 })
    .toFile(path.join(PUBLIC_DIR, 'logo-1024.png'));

  // Crop square of 640x640 centered at (511, 512) for optimum luxury padding (61px margins)
  const cropped = await sharp(SOURCE_IMAGE)
    .extract({ left: 191, top: 192, width: 640, height: 640 })
    .toBuffer();

  // 1. High-resolution 512x512 Master Badge
  await sharp(cropped)
    .resize(512, 512, { kernel: sharp.kernel.lanczos3 })
    .png({ quality: 100 })
    .toFile(path.join(PUBLIC_DIR, 'logo-512.png'));

  // 2. Android Chrome 512x512 & 192x192
  await sharp(cropped)
    .resize(512, 512, { kernel: sharp.kernel.lanczos3 })
    .png()
    .toFile(path.join(PUBLIC_DIR, 'android-chrome-512x512.png'));

  await sharp(cropped)
    .resize(192, 192, { kernel: sharp.kernel.lanczos3 })
    .png()
    .toFile(path.join(PUBLIC_DIR, 'android-chrome-192x192.png'));

  // 3. Apple Touch Icon 180x180
  await sharp(cropped)
    .resize(180, 180, { kernel: sharp.kernel.lanczos3 })
    .png()
    .toFile(path.join(PUBLIC_DIR, 'apple-touch-icon.png'));

  // 4. Favicon Suite (48x48, 32x32, 16x16, .ico)
  // To ensure the metallic emblem is hyper-sharp at 16px and 32px (beside links in browser tabs and new windows),
  // apply slight contrast enhancement and unsharp masking for icon sizes
  await sharp(cropped)
    .resize(48, 48, { kernel: sharp.kernel.lanczos3 })
    .sharpen({ sigma: 1, m1: 1.5, m2: 0.5 })
    .png()
    .toFile(path.join(PUBLIC_DIR, 'favicon-48x48.png'));

  const fav32 = await sharp(cropped)
    .resize(32, 32, { kernel: sharp.kernel.lanczos3 })
    .sharpen({ sigma: 1, m1: 2, m2: 0.7 })
    .png()
    .toBuffer();

  fs.writeFileSync(path.join(PUBLIC_DIR, 'favicon-32x32.png'), fav32);
  fs.writeFileSync(path.join(PUBLIC_DIR, 'favicon.png'), fav32);
  fs.writeFileSync(path.join(PUBLIC_DIR, 'favicon.ico'), fav32);

  await sharp(cropped)
    .resize(16, 16, { kernel: sharp.kernel.lanczos3 })
    .sharpen({ sigma: 0.8, m1: 2.5, m2: 1.0 })
    .png()
    .toFile(path.join(PUBLIC_DIR, 'favicon-16x16.png'));

  // 5. Transparent PNG version where the deep dark background is turned into transparency
  // while maintaining the glowing red halo and brushed chrome
  const rawObj = await sharp(cropped)
    .resize(512, 512, { kernel: sharp.kernel.lanczos3 })
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { data } = rawObj;
  const rgba = Buffer.alloc(512 * 512 * 4);

  for (let i = 0; i < 512 * 512; i++) {
    const r = data[i * 3];
    const g = data[i * 3 + 1];
    const b = data[i * 3 + 2];

    const brightness = Math.max(r, g, b);
    let alpha = 255;
    if (brightness < 18) {
      alpha = 0;
    } else if (brightness < 45) {
      // Smooth falloff preserving the outer crimson halo
      alpha = Math.round(((brightness - 18) / 27) * 255);
    }

    rgba[i * 4] = r;
    rgba[i * 4 + 1] = g;
    rgba[i * 4 + 2] = b;
    rgba[i * 4 + 3] = alpha;
  }

  await sharp(rgba, { raw: { width: 512, height: 512, channels: 4 } })
    .png()
    .toFile(path.join(PUBLIC_DIR, 'logo-transparent.png'));

  console.log('Finished generating all luxury AETHER brand assets:');
  console.log(' - logo-1024.png (original full resolution)');
  console.log(' - logo-512.png (master centered badge)');
  console.log(' - logo-transparent.png (alpha keyed with neon halo)');
  console.log(' - apple-touch-icon.png (180x180)');
  console.log(' - android-chrome-512x512.png & 192x192.png');
  console.log(' - favicon-48x48.png, favicon-32x32.png, favicon-16x16.png, favicon.ico');
}

generateAllLogoAssets().catch(console.error);
