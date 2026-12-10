const sharp = require("sharp");
const path = require("path");

const input = path.join(__dirname, "../public/mskp-logo.png");
const output = path.join(__dirname, "../public/mskp-logo-transparent.png");

async function removeBackground() {
  const { data, info } = await sharp(input)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const pixels = new Uint8Array(data);

  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i];
    const g = pixels[i + 1];
    const b = pixels[i + 2];

    const brightness = (r + g + b) / 3;
    const maxChannel = Math.max(r, g, b);
    const minChannel = Math.min(r, g, b);
    const saturation = maxChannel === 0 ? 0 : (maxChannel - minChannel) / maxChannel;

    // Make light gray/white background and dot pattern transparent
    if (brightness > 210 && saturation < 0.15) {
      pixels[i + 3] = 0;
    } else if (brightness > 185 && saturation < 0.08) {
      pixels[i + 3] = Math.max(0, 255 - (brightness - 185) * 8);
    }
  }

  await sharp(pixels, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .trim({ threshold: 10 })
    .png()
    .toFile(output);

  console.log("Saved:", output);
}

removeBackground().catch(console.error);
