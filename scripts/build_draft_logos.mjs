import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

// Let's create two bespoke luxury designs:
// Design 1: The Modern Architectural "Æ" Ligature (Precision geometric sans-serif ligature)
// Design 2: The Kinetic Prism "A" (Forward-angled luxury geometric faceted mark)

// Design 1: Haute Couture "Æ" Ligature
// Perfectly aligned on a 512x512 grid, glyph bounds 120,96 to 392,416 (width 272, height 320)
// With precision chamfers and golden-ratio negative space.
const svgMonogramDark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <!-- Minimalist Pure Black / Dark Obsidian on transparent for Light Theme Navbars -->
  <g fill="#0A0A0C">
    <!-- Left diagonal stem of A -->
    <polygon points="198,96 250,96 156,416 104,416"/>
    <!-- Shared Vertical Spine of A & E -->
    <polygon points="244,96 296,96 296,416 244,416"/>
    <!-- Horizontal Crossbar bridging A to Spine -->
    <polygon points="196,268 248,268 248,312 183,312"/>
    <!-- Top Arm of E with 30-deg precision chamfer -->
    <polygon points="296,96 414,96 386,144 296,144"/>
    <!-- Middle Arm of E with 30-deg precision chamfer -->
    <polygon points="296,268 384,268 358,312 296,312"/>
    <!-- Bottom Arm of E with 30-deg precision chamfer -->
    <polygon points="296,368 386,368 414,416 296,416"/>
  </g>
</svg>`;

// Design 1 Badge: Inverted crisp white on luxury dark squircle with subtle crimson accent
const svgMonogramBadge = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#141418"/>
      <stop offset="100%" stop-color="#070709"/>
    </linearGradient>
    <linearGradient id="glyphGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#ECECED"/>
    </linearGradient>
  </defs>
  <!-- Squircle Base -->
  <rect width="512" height="512" rx="120" fill="url(#bgGrad)"/>
  <rect x="8" y="8" width="496" height="496" rx="112" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="2"/>
  
  <g fill="url(#glyphGrad)">
    <!-- Left diagonal stem of A -->
    <polygon points="198,104 250,104 156,408 104,408"/>
    <!-- Shared Vertical Spine of A & E -->
    <polygon points="244,104 296,104 296,408 244,408"/>
    <!-- Horizontal Crossbar bridging A to Spine -->
    <polygon points="196,266 248,266 248,308 183,308"/>
    <!-- Top Arm of E with precision chamfer -->
    <polygon points="296,104 412,104 384,150 296,150"/>
    <!-- Middle Arm of E with precision chamfer -->
    <polygon points="296,266 382,266 356,308 296,308"/>
    <!-- Bottom Arm of E with precision chamfer -->
    <polygon points="296,362 384,362 412,408 296,408"/>
  </g>
  <!-- Minimalist High-Precision Crimson Accent Dot / Slash -->
  <polygon points="244,104 250,104 250,150 244,150" fill="#FF3B30"/>
</svg>`;

// Design 2: Kinetic Prism / Diamond Emblem (Matching the reference Figma layout's faceted mark)
// A sleek, dual-faceted kinetic prism that forms the letter A in negative space
const svgKineticPrism = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="prismLeft" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1A1A1E"/>
      <stop offset="100%" stop-color="#0A0A0C"/>
    </linearGradient>
    <linearGradient id="prismRight" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2C2C34"/>
      <stop offset="100%" stop-color="#141418"/>
    </linearGradient>
  </defs>
  <!-- Left Facet -->
  <polygon points="256,76 136,396 256,336" fill="url(#prismLeft)"/>
  <!-- Right Facet -->
  <polygon points="256,76 256,336 376,396" fill="url(#prismRight)"/>
  <!-- Kinetic Core Highlight -->
  <polygon points="256,120 220,310 256,290" fill="#FF3B30" opacity="0.9"/>
  <polygon points="256,120 256,290 292,310" fill="#FF5E54" opacity="0.9"/>
</svg>`;

async function renderDrafts() {
  fs.mkdirSync('client/src/assets/logo_options', { recursive: true });
  
  await sharp(Buffer.from(svgMonogramDark)).resize(512, 512).png().toFile('client/src/assets/logo_options/monogram_dark.png');
  await sharp(Buffer.from(svgMonogramBadge)).resize(512, 512).png().toFile('client/src/assets/logo_options/monogram_badge.png');
  await sharp(Buffer.from(svgKineticPrism)).resize(512, 512).png().toFile('client/src/assets/logo_options/kinetic_prism.png');
  
  console.log('Saved draft logo options in client/src/assets/logo_options/');
}

renderDrafts().catch(console.error);
