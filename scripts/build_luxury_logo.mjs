import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

// Precision Italic Architectural Æ Ligature for AETHER (Luxury Haute Couture)
// 12-degree forward slant for kinetic momentum
// Perfectly harmonized stroke weights (42px) and negative space apertures

const svgPureBlack = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <g fill="#0A0A0C">
    <!-- Slanted Left Leg of 'A' -->
    <polygon points="196,104 246,104 154,408 104,408"/>
    <!-- Central Spine bridging A and E -->
    <polygon points="240,104 290,104 290,408 240,408"/>
    <!-- Triangular Counter Bridge (A Crossbar) -->
    <polygon points="192,270 242,270 242,312 179,312"/>
    <!-- Top Arm of 'E' with forward chamfer -->
    <polygon points="290,104 416,104 388,148 290,148"/>
    <!-- Middle Arm of 'E' with forward chamfer -->
    <polygon points="290,270 388,270 360,312 290,312"/>
    <!-- Bottom Arm of 'E' with forward chamfer -->
    <polygon points="290,364 388,364 416,408 290,408"/>
  </g>
  <!-- Subtle Crimson Kinetic Energy Notch -->
  <polygon points="240,104 246,104 246,148 240,148" fill="#FF3B30"/>
</svg>`;

const svgDarkBadge = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="bgG" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#141418"/>
      <stop offset="100%" stop-color="#08080A"/>
    </linearGradient>
    <linearGradient id="rimG" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="rgba(255,255,255,0.18)"/>
      <stop offset="50%" stop-color="rgba(255,59,48,0.2)"/>
      <stop offset="100%" stop-color="rgba(255,255,255,0.05)"/>
    </linearGradient>
  </defs>
  <!-- Premium Dark Squircle Base -->
  <rect width="512" height="512" rx="124" fill="url(#bgG)"/>
  <rect x="6" y="6" width="500" height="500" rx="118" fill="none" stroke="url(#rimG)" stroke-width="2.5"/>
  
  <!-- Architectural Æ Monogram in Crisp Alabaster Platinum -->
  <g fill="#F5F5F7">
    <!-- Slanted Left Leg of 'A' -->
    <polygon points="196,104 246,104 154,408 104,408"/>
    <!-- Central Spine bridging A and E -->
    <polygon points="240,104 290,104 290,408 240,408"/>
    <!-- Triangular Counter Bridge (A Crossbar) -->
    <polygon points="192,270 242,270 242,312 179,312"/>
    <!-- Top Arm of 'E' with forward chamfer -->
    <polygon points="290,104 416,104 388,148 290,148"/>
    <!-- Middle Arm of 'E' with forward chamfer -->
    <polygon points="290,270 388,270 360,312 290,312"/>
    <!-- Bottom Arm of 'E' with forward chamfer -->
    <polygon points="290,364 388,364 416,408 290,408"/>
  </g>
  <!-- Micro Crimson Kinetic Accent -->
  <polygon points="240,104 246,104 246,148 240,148" fill="#FF3B30"/>
</svg>`;

async function buildRedesignedLogo() {
  const publicDir = 'client/public';
  const assetsDir = 'client/src/assets';
  fs.mkdirSync(assetsDir, { recursive: true });

  // 1. Save SVGs
  fs.writeFileSync(path.join(publicDir, 'logo.svg'), svgDarkBadge);
  fs.writeFileSync(path.join(publicDir, 'logo-black.svg'), svgPureBlack);
  fs.writeFileSync(path.join(assetsDir, 'aether-logo.svg'), svgDarkBadge);
  fs.writeFileSync(path.join(assetsDir, 'aether-logo-black.svg'), svgPureBlack);

  // 2. High-Res PNGs
  const badgeBuf = Buffer.from(svgDarkBadge);
  const blackBuf = Buffer.from(svgPureBlack);

  await sharp(badgeBuf).resize(512, 512).png().toFile(path.join(publicDir, 'logo-512.png'));
  await sharp(badgeBuf).resize(512, 512).png().toFile(path.join(assetsDir, 'logo-512.png'));
  await sharp(blackBuf).resize(512, 512).png().toFile(path.join(publicDir, 'logo-transparent.png'));
  await sharp(blackBuf).resize(512, 512).png().toFile(path.join(assetsDir, 'logo-transparent.png'));

  // 3. Icons for All Platforms & Devices
  await sharp(badgeBuf).resize(180, 180).png().toFile(path.join(publicDir, 'apple-touch-icon.png'));
  await sharp(badgeBuf).resize(192, 192).png().toFile(path.join(publicDir, 'android-chrome-192x192.png'));
  await sharp(badgeBuf).resize(512, 512).png().toFile(path.join(publicDir, 'android-chrome-512x512.png'));

  // 4. Crisp Multi-Scale Favicons
  await sharp(badgeBuf).resize(48, 48).sharpen({ sigma: 1, m1: 1.5, m2: 0.5 }).png().toFile(path.join(publicDir, 'favicon-48x48.png'));
  const fav32 = await sharp(badgeBuf).resize(32, 32).sharpen({ sigma: 1, m1: 2, m2: 0.7 }).png().toBuffer();
  fs.writeFileSync(path.join(publicDir, 'favicon-32x32.png'), fav32);
  fs.writeFileSync(path.join(publicDir, 'favicon.png'), fav32);
  fs.writeFileSync(path.join(publicDir, 'favicon.ico'), fav32);

  await sharp(badgeBuf).resize(16, 16).sharpen({ sigma: 0.8, m1: 2.5, m2: 1.0 }).png().toFile(path.join(publicDir, 'favicon-16x16.png'));

  console.log('Successfully engineered luxury architectural AETHER logo suite!');
}

buildRedesignedLogo().catch(console.error);
