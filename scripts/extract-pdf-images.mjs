import fs from 'fs';
import path from 'path';

const pdfPath = path.resolve('public/assets/catalogue/Sohrai-Catalogue.pdf');
const outDir = path.resolve('public/assets/catalogue-extracted');
fs.mkdirSync(outDir, { recursive: true });

const buf = fs.readFileSync(pdfPath);
let count = 0;
let pos = 0;

while (pos < buf.length) {
  const start = buf.indexOf(Buffer.from([0xff, 0xd8, 0xff]), pos);
  if (start === -1) break;
  const end = buf.indexOf(Buffer.from([0xff, 0xd9]), start + 3);
  if (end === -1) break;

  const imgBuf = buf.subarray(start, end + 2);
  // Filter out tiny thumbnails/icons (< 15KB)
  if (imgBuf.length > 15000) {
    count++;
    const fileName = `artwork-${String(count).padStart(2, '0')}.jpg`;
    fs.writeFileSync(path.join(outDir, fileName), imgBuf);
  }
  pos = end + 2;
}

console.log(`Extracted ${count} high-resolution JPEG artworks to ${outDir}`);
