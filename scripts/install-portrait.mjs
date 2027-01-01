// Installs AThar Ali's portrait (stored as base64 text in assets-src/)
// into public/assets before every build, so all hosts (GitHub Pages,
// Vercel, local) show his photo instead of the original author's.
import sharp from 'sharp';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const OUT = 'public/assets';
mkdirSync(OUT, { recursive: true });
const raw = Buffer.from(readFileSync('assets-src/portrait.jpg.b64', 'utf8'), 'base64');
for (const w of [420, 720, 1100]) {
  await sharp(raw).resize({ width: w }).webp({ quality: 85 }).toFile(`${OUT}/portrait-${w}.webp`);
}
await sharp(raw).jpeg({ quality: 88 }).toFile(`${OUT}/og-image.jpg`);
for (const [name, widths] of [['portrait-about', [720, 1100]], ['portrait-square', [420, 720]]]) {
  const data = Buffer.from(readFileSync(`assets-src/${name}.jpg.b64`, 'utf8'), 'base64');
  for (const w of widths) {
    await sharp(data).resize({ width: w }).webp({ quality: 85 }).toFile(`${OUT}/${name}-${w}.webp`);
  }
}
writeFileSync(`${OUT}/Athar_Ali_Resume.pdf`, Buffer.from(readFileSync('assets-src/resume.pdf.b64', 'utf8'), 'base64'));
console.log('AThar portraits + resume installed');
