const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const INPUT_DIR  = './images';
const OUTPUT_DIR = './images-watermarked';
const LOGO_PATH  = './images/logo.png';

// 🔧 Réglages du watermark
const LOGO_SIZE_RATIO = 0.14;   // taille du logo (14% du plus petit côté)
const LOGO_OPACITY    = 0.28;   // opacité du logo
const TEXT_OPACITY    = 0.55;   // opacité du texte "© D3S"
const MARGIN_RATIO    = 0.015;  // 👈 marge TRÈS réduite (1.5% de la hauteur)

if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });

// Texte © D3S (SVG transparent)
const watermarkText = Buffer.from(`
<svg width="600" height="80" xmlns="http://www.w3.org/2000/svg">
  <text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle"
        font-family="Poppins, Arial, sans-serif" font-size="28" font-weight="700"
        fill="rgba(212,175,55,${TEXT_OPACITY})" letter-spacing="3">
    © D3S
  </text>
</svg>
`);

async function watermarkImage(input, output) {
    try {
        const img = sharp(input);
        const meta = await img.metadata();

        // 1) Logo redimensionné
        const logoSize = Math.round(Math.min(meta.width, meta.height) * LOGO_SIZE_RATIO);
        let logo = await sharp(LOGO_PATH)
            .resize(logoSize, logoSize)
            .png()
            .toBuffer();

        // 2) Rendre le logo semi-transparent
        logo = await sharp(logo)
            .ensureAlpha()
            .composite([{
                input: Buffer.from([
                    255, 255, 255, Math.round(LOGO_OPACITY * 255)
                ]),
                raw: { width: 1, height: 1, channels: 4 },
                tile: true,
                blend: 'dest-in'
            }])
            .png()
            .toBuffer();

        // 3) Position du logo : TRÈS BAS, centré horizontalement
        const margin   = Math.round(meta.height * MARGIN_RATIO);
        const logoLeft = Math.round((meta.width - logoSize) / 2);
        const logoTop  = meta.height - logoSize - margin;

        // 4) Position du texte : collé sous le logo (dans la marge)
        const textLeft = Math.round((meta.width - 600) / 2);
        const textTop  = logoTop + logoSize - 14;

        await sharp(input)
            .composite([
                { input: logo,          left: logoLeft, top: logoTop,  blend: 'over' },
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