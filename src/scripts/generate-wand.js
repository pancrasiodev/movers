import sharp from 'sharp';
import fs from 'fs';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 440" width="440" height="440">
  <defs>
    <filter id="wandStickerGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feDropShadow dx="0" dy="12" stdDeviation="18" flood-color="#0180D4" flood-opacity="0.32" />
      <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#000000" flood-opacity="0.25" />
    </filter>
  </defs>

  <g filter="url(#wandStickerGlow)">
    <!-- 1. BROAD WHITE STICKER BACKING LAYER -->
    <g stroke="#FFFFFF" stroke-width="28" stroke-linecap="round" stroke-linejoin="round" fill="#FFFFFF">
      <!-- Diagonal Shaft with white sticker buffer -->
      <line x1="20" y1="410" x2="68" y2="362" />
      <line x1="94" y1="336" x2="168" y2="262" />

      <!-- Outer Star Contour -->
      <polygon points="186,112 212,178 282,184 228,228 245,296 186,256 128,296 145,228 92,184 162,178" />

      <!-- Faint Ray Guides -->
      <line x1="132" y1="116" x2="114" y2="68" />
      <line x1="210" y1="104" x2="226" y2="56" />
      <line x1="282" y1="138" x2="320" y2="100" />
      <line x1="310" y1="206" x2="356" y2="192" />

      <!-- Puffed 4-Point Sparkle 1 (Top Left) -->
      <path d="M 68,36 C 74,54 84,64 102,70 C 84,76 74,86 68,104 C 62,86 52,76 34,70 C 52,64 62,54 68,36 Z" />

      <!-- Puffed 4-Point Sparkle 2 (Bottom Right) -->
      <path d="M 354,278 C 360,296 370,306 388,312 C 370,318 360,328 354,346 C 348,328 338,318 320,312 C 338,306 348,296 354,278 Z" />
    </g>

    <!-- 2. FAINT TRANSLUCENT INNER STAR HALO & CONNECTOR RAYS -->
    <!-- Translucent Connector Lines from Star to Pills -->
    <line x1="162" y1="140" x2="124" y2="92" stroke="rgba(226, 232, 240, 0.45)" stroke-width="3" />
    <line x1="198" y1="130" x2="220" y2="82" stroke="rgba(226, 232, 240, 0.45)" stroke-width="3" />
    <line x1="245" y1="155" x2="295" y2="122" stroke="rgba(226, 232, 240, 0.45)" stroke-width="3" />
    <line x1="262" y1="200" x2="328" y2="198" stroke="rgba(226, 232, 240, 0.45)" stroke-width="3" />

    <!-- Translucent Outer Star Halo -->
    <polygon points="186,112 212,178 282,184 228,228 245,296 186,256 128,296 145,228 92,184 162,178"
             fill="none" stroke="rgba(226, 232, 240, 0.55)" stroke-width="4.5" stroke-linejoin="round" />

    <!-- 3. FOREGROUND VIBRANT ROYAL BLUE ELEMENTS -->
    <g fill="#0180D4" stroke="#0180D4">
      <!-- Lower handle segment (diagonal) -->
      <line x1="20" y1="410" x2="68" y2="362" stroke-width="19" stroke-linecap="round" />

      <!-- Upper main shaft (diagonal leading to star base) -->
      <line x1="94" y1="336" x2="170" y2="260" stroke-width="19" stroke-linecap="round" />

      <!-- 5-Point Blue Star at the wand tip -->
      <polygon points="186,138 203,184 252,188 214,219 226,266 186,238 146,266 158,219 120,188 169,184"
               stroke-width="3" stroke-linejoin="round" />

      <!-- 4 Radiating Capsule Rays -->
      <line x1="132" y1="116" x2="114" y2="68" stroke-width="14" stroke-linecap="round" />
      <line x1="210" y1="104" x2="226" y2="56" stroke-width="14" stroke-linecap="round" />
      <line x1="282" y1="138" x2="320" y2="100" stroke-width="14" stroke-linecap="round" />
      <line x1="310" y1="206" x2="356" y2="192" stroke-width="14" stroke-linecap="round" />

      <!-- Puffed 4-Point Sparkle 1 (Top Left) -->
      <path d="M 68,40 C 73,56 83,66 99,70 C 83,74 73,84 68,100 C 63,84 53,74 37,70 C 53,66 63,56 68,40 Z" stroke-width="1.5" />

      <!-- Puffed 4-Point Sparkle 2 (Bottom Right) -->
      <path d="M 354,282 C 359,298 369,308 385,312 C 369,316 359,326 354,342 C 349,326 339,316 323,312 C 339,308 349,298 354,282 Z" stroke-width="1.5" />
    </g>
  </g>
</svg>`;

fs.writeFileSync('c:/Users/Pancrasio/Desktop/movers/public/images/magic-wand-sticker.svg', svg);
sharp(Buffer.from(svg)).png().toFile('c:/Users/Pancrasio/Desktop/movers/public/images/magic-wand-sticker.png').then(() => {
  console.log('Successfully updated magic-wand-sticker.svg and magic-wand-sticker.png');
});
