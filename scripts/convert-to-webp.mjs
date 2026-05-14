/**
 * Converts all PNG/JPG images in src/assets/images/ to WebP.
 * Then updates all bare filename references in src/ (.ts, .astro files).
 * Static public/ paths (e.g. /images/favicon.png) are NOT touched.
 */

import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import fg from 'fast-glob';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const imgDir = path.join(root, 'src/assets/images');
const srcDir = path.join(root, 'src');

// ── 1. Convert images ────────────────────────────────────────────────────────

const files = await fg('**/*.{jpg,jpeg,png}', { cwd: imgDir, absolute: true });
files.sort();

let converted = 0;
let skipped = 0;

console.log(`\nConverting ${files.length} images to WebP...\n`);

for (const file of files) {
  const ext = path.extname(file);
  const webpPath = file.slice(0, -ext.length) + '.webp';

  try {
    await sharp(file).webp({ quality: 85 }).toFile(webpPath);
    fs.unlinkSync(file);
    console.log(`  ✓  ${path.basename(file)} → ${path.basename(webpPath)}`);
    converted++;
  } catch (err) {
    console.error(`  ✗  ${path.basename(file)}: ${err.message}`);
    skipped++;
  }
}

console.log(`\nDone: ${converted} converted, ${skipped} failed.\n`);

// ── 2. Update references in src/ ─────────────────────────────────────────────
// Only replaces bare filenames in quotes — e.g. 'hero.jpg' → 'hero.webp'
// Does NOT touch paths containing '/' (e.g. /images/favicon.png).

const srcFiles = await fg('**/*.{ts,astro}', { cwd: srcDir, absolute: true });

// Regex: quote · no-slash chars · .jpg/.jpeg/.png · quote
// Captures: (quote)(basename)(ext)(quote)
const EXT_RE = /(['"])([^'"\/\\]+)\.(jpg|jpeg|png)(['"])/g;

let refFiles = 0;
let refCount = 0;

console.log('Updating filename references in src/...\n');

for (const file of srcFiles) {
  const original = fs.readFileSync(file, 'utf8');
  const updated = original.replace(EXT_RE, (_, q1, base, _ext, q2) => {
    refCount++;
    return `${q1}${base}.webp${q2}`;
  });

  if (updated !== original) {
    fs.writeFileSync(file, updated, 'utf8');
    const rel = path.relative(root, file);
    const count = (original.match(EXT_RE) || []).length;
    console.log(`  ✓  ${rel}  (${count} ref${count !== 1 ? 's' : ''})`);
    refFiles++;
  }
}

console.log(`\nDone: ${refCount} references updated across ${refFiles} files.\n`);
