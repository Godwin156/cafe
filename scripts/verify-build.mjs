import fs from 'node:fs';
import path from 'node:path';
import { MENU_ITEMS, CATERING_PACKAGES } from '../src/data/bakeryData.js';

const distDir = path.resolve('dist');
const pages = ['index.html', 'menu.html', 'catering.html', 'about.html', 'contact.html'];
let errors = 0;

for (const page of pages) {
  const fullPath = path.join(distDir, page);
  if (!fs.existsSync(fullPath)) {
    console.error(`MISSING PAGE: ${page}`);
    errors++;
    continue;
  }

  const html = fs.readFileSync(fullPath, 'utf8');

  // Verify all static asset references in HTML (src, href, srcset)
  const assetRefs = [
    ...[...html.matchAll(/(?:src|href)="(\/(?:images|assets|favicon)[^"]+)"/g)].map((m) => m[1]),
    ...[...html.matchAll(/(\/images\/[^\s",]+\.webp)/g)].map((m) => m[1]),
  ];

  for (const ref of new Set(assetRefs)) {
    if (!fs.existsSync(path.join(distDir, ref))) {
      console.error(`MISSING ASSET in ${page}: ${ref}`);
      errors++;
    }
  }

  // Verify all internal HTML page links resolve to real built routes
  const routeLinks = [...html.matchAll(/href="(\/[a-z]+\.html)(?:[?#][^"]*)?"/g)].map((m) => m[1]);
  for (const link of new Set(routeLinks)) {
    if (!fs.existsSync(path.join(distDir, link))) {
      console.error(`BROKEN ROUTE in ${page}: ${link}`);
      errors++;
    }
  }

  console.log(
    `OK ${page.padEnd(14)} -> ${new Set(assetRefs).size} assets verified, ${new Set(routeLinks).size} internal routes verified`
  );
}

// Verify JSON-LD structured data in index.html
const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
const ldMatch = indexHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
if (!ldMatch) {
  console.error('MISSING JSON-LD in index.html');
  errors++;
} else {
  const parsed = JSON.parse(ldMatch[1]);
  console.log(`OK JSON-LD        -> @type="${parsed['@type']}", name="${parsed.name}"`);
}

// Verify every image referenced dynamically by MENU_ITEMS and CATERING_PACKAGES exists in 480w and 840w
const dynamicImages = new Set([
  ...MENU_ITEMS.map((i) => i.image),
  ...CATERING_PACKAGES.map((p) => p.image),
]);

for (const img of dynamicImages) {
  for (const width of ['480', '840']) {
    const file = path.join(distDir, 'images', `${img}-${width}.webp`);
    if (!fs.existsSync(file)) {
      console.error(`MISSING DYNAMIC CARD IMAGE: /images/${img}-${width}.webp`);
      errors++;
    }
  }
}
console.log(`OK Dynamic Menu   -> ${dynamicImages.size} image sets verified (480w & 840w WebP)`);

if (errors > 0) {
  console.error(`FAILED with ${errors} error(s).`);
  process.exit(1);
}

console.log('ALL CHECKS PASSED WITH 0 ERRORS.');
