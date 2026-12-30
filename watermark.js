const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const INPUT_DIR  = './images';
const OUTPUT_DIR = './images-watermarked';
const LOGO_PATH  = './images/logo.png';

if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });

// Texte © D3S (SVG transparent)
const watermarkText = Buffer.from(`
<svg width="600" height="80" xmlns="http://www.w3.org/2000/svg">
  <text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle"
        font-family="Poppins, Arial, sans-serif" font-size="32" font-weight="700"
        fill="rgba(212,175,55,0.85)" letter-spacing="3">
    © D3S
  </text>
</svg>
`);

async function watermarkImage(input, output) {
    try {
        const img = sharp(input);
        const meta = await img.metadata();

        // Logo : 22% du plus petit côté, centré
        const logoSize = Math.round(Math.min(meta.width, meta.height) * 0.22);
        const logo = await sharp(LOGO_PATH)
            .resize(logoSize, logoSize)
            .png()
            .toBuffer();

        // Position du logo : centré
        const logoLeft = Math.round((meta.width  - logoSize) / 2);
        const logoTop  = Math.round((meta.height - logoSize) / 2);

        // Position du texte : juste en dessous du logo
        const textLeft = Math.round((meta.width - 600) / 2);
        const textTop  = logoTop + logoSize + 10;

        await sharp(input)
            .composite([
                { input: logo,       left: logoLeft, top: logoTop,  blend: 'over' },
                { input: watermarkText, left: textLeft, top: textTop, blend: 'over' }
            ])
            .jpeg({ quality: 85 })
            .toFile(output);

        console.log(`✅ ${path.basename(input)}`);
    } catch (err) {
        console.error(`❌ ${input}:`, err.message);
    }
}

(async () => {
    const files = fs.readdirSync(INPUT_DIR)
        .filter(f => /\.(jpe?g|png|webp)$/i.test(f));

    for (const file of files) {
        await watermarkImage(
            path.join(INPUT_DIR, file),
            path.join(OUTPUT_DIR, file)
        );
    }
    console.log(`\n🎉 ${files.length} image(s) → ${OUTPUT_DIR}`);
})();