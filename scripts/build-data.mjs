#!/usr/bin/env node
/**
 * One-time migration: parse the legacy `assets/<type>/<folder>/desc.txt` files
 * into hand-editable JSON arrays (src/data/paintings.json, src/data/quilts.json)
 * and copy each work's source image into public/art/<type>/<slug>.jpg.
 *
 * After this runs, the JSON files are the source of truth. To add a work later:
 * drop its image in public/art/<type>/ and add an object to the matching array.
 *
 * Usage: node scripts/build-data.mjs
 */
import { readFileSync, readdirSync, existsSync, mkdirSync, copyFileSync, writeFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(root, 'assets');
const DATA_DIR = join(root, 'src', 'data');
const PUBLIC_ART = join(root, 'public', 'art');

const TYPES = [
  { dir: 'paintings', category: 'Paintings' },
  { dir: 'quilts', category: 'Quilts' },
];

/** Pull a single-line value for `key:` out of the raw desc.txt text. */
function field(text, key) {
  const re = new RegExp('^\\s*' + key + '\\s*:\\s*(.*)$', 'm');
  const m = text.match(re);
  return m ? m[1].trim() : '';
}

/** describe: can span many lines until the closing quote — grab it specially. */
function describeField(text) {
  const idx = text.search(/^\s*describe\s*:/m);
  if (idx === -1) return '';
  let after = text.slice(idx).replace(/^\s*describe\s*:/, '');
  // strip a leading quote, then take up to the matching closing quote if present
  after = after.replace(/^\s*"/, '');
  const close = after.lastIndexOf('"');
  if (close !== -1) after = after.slice(0, close);
  return after;
}

function unquote(s) {
  return s.replace(/^"+|"+$/g, '').trim();
}

/** Turn the legacy describe HTML-ish blob into clean plain text. */
function cleanDescription(raw) {
  return unquote(raw)
    .replace(/<p>/gi, '\n\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .split('\n').map((l) => l.trim()).join('\n')
    .trim();
}

/** Best-effort medium extraction (Acrylic on canvas, Oil on linen, ...). */
function extractMaterials(desc) {
  const m = desc.match(/\b(Acrylic|Oil|Watercolou?r|Gouache|Mixed media|Hand-pieced[^.\n]*|Cotton[^.\n]*)\b[^.\n]*/i);
  if (!m) return '';
  return m[0].replace(/^Materials?:\s*/i, '').replace(/\s+/g, ' ').trim();
}

/** Best-effort dimensions (40" x 30", 24 inches x 18 inches). */
function extractDimensions(desc) {
  const m = desc.match(/(\d+(?:\.\d+)?)\s*(?:inches|inch|in|")\s*(?:x|×|by)\s*(\d+(?:\.\d+)?)\s*(?:inches|inch|in|")?/i);
  if (!m) return '';
  return `${m[1]} × ${m[2]} in`;
}

function yearFrom(id, folder) {
  const m = (id + ' ' + folder).match(/(19|20)\d{2}/);
  return m ? m[0] : '';
}

/** year + sequence for newest-first ordering, parsed from folder like 2008-9-Flood. */
function sortKey(folder) {
  const m = folder.match(/^((?:19|20)\d{2})-(\d+)/);
  const year = m ? parseInt(m[1], 10) : 0;
  const seq = m ? parseInt(m[2], 10) : 0;
  return year * 1000 + seq;
}

/** Resolve the real image file in a folder, tolerating case / missing source. */
function resolveImage(folderPath, source) {
  const files = readdirSync(folderPath);
  const isArt = (f) =>
    /\.(jpe?g|png|gif)$/i.test(f) &&
    !/thumb/i.test(f) &&
    !/^DSCN/i.test(f) &&
    f.toLowerCase() !== 'thumbs.db';

  if (source) {
    const exact = files.find((f) => f === source);
    if (exact) return exact;
    const stem = source.replace(/\.[^.]+$/, '').toLowerCase();
    const ci = files.find((f) => isArt(f) && f.replace(/\.[^.]+$/, '').toLowerCase() === stem);
    if (ci) return ci;
  }
  // fall back to the first real artwork image in the folder
  const art = files.filter(isArt).sort((a, b) => statSync(join(folderPath, b)).size - statSync(join(folderPath, a)).size);
  return art[0] || null;
}

mkdirSync(DATA_DIR, { recursive: true });

for (const { dir, category } of TYPES) {
  const typeDir = join(SRC, dir);
  const outImgDir = join(PUBLIC_ART, dir);
  mkdirSync(outImgDir, { recursive: true });

  const folders = readdirSync(typeDir).filter((f) => {
    const p = join(typeDir, f);
    return f[0] !== '.' && statSync(p).isDirectory();
  });

  const works = [];
  const skipped = [];

  for (const folder of folders) {
    const folderPath = join(typeDir, folder);
    const descPath = join(folderPath, 'desc.txt');
    if (!existsSync(descPath)) { skipped.push(`${folder} (no desc.txt)`); continue; }

    const text = readFileSync(descPath, 'latin1');
    const title = unquote(field(text, 'name')) || folder.replace(/^[\d-]+/, '').replace(/([a-z])([A-Z])/g, '$1 $2');
    const id = unquote(field(text, 'id'));
    const source = unquote(field(text, 'source'));
    const description = cleanDescription(describeField(text));

    const imgFile = resolveImage(folderPath, source);
    if (!imgFile) { skipped.push(`${folder} (no image)`); continue; }

    const ext = imgFile.match(/\.[^.]+$/)[0].toLowerCase();
    const slug = folder;
    copyFileSync(join(folderPath, imgFile), join(outImgDir, slug + ext));

    const materials = extractMaterials(description);
    const dimensions = extractDimensions(description);

    works.push({
      id: slug,
      title: title.replace(/\s+/g, ' ').trim(),
      category,
      image: `art/${dir}/${slug}${ext}`,
      alt: `${title} — ${category.slice(0, -1).toLowerCase()} by Sara Mayeno`,
      materials: materials || (category === 'Paintings' ? 'Acrylic on canvas' : ''),
      dimensions,
      year: yearFrom(id, folder),
      description,
    });
  }

  works.sort((a, b) => sortKey(b.id) - sortKey(a.id));

  const outFile = join(DATA_DIR, `${dir}.json`);
  writeFileSync(outFile, JSON.stringify(works, null, 2) + '\n');
  console.log(`${dir}: wrote ${works.length} works → ${outFile}`);
  if (skipped.length) console.log(`  skipped ${skipped.length}: ${skipped.join(', ')}`);
}
