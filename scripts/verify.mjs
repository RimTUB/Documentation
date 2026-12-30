import fs from 'node:fs';
import path from 'node:path';
import {load} from 'cheerio';

// Keep existing public routes and heading IDs stable.
const pages = JSON.parse(fs.readFileSync(new URL('./public-routes.json', import.meta.url), 'utf8'));
const result = {checked: 0, missing: [], missingAnchors: []};

for (const {route, anchors} of pages) {
  const output = route === '/' ? 'build/index.html' : path.join('build', route.slice(1), 'index.html');
  if (!fs.existsSync(output)) {
    result.missing.push(route);
    continue;
  }
  result.checked++;
  if (!anchors.length) continue;
  const $ = load(fs.readFileSync(output, 'utf8'));
  const ids = new Set($('[id]').map((_index, element) => $(element).attr('id')).get());
  for (const id of anchors) {
    if (!ids.has(id)) result.missingAnchors.push(`${route}#${id}`);
  }
}

console.log(`Checked ${result.checked}/${pages.length} published routes; missing ${result.missing.length}; missing anchors ${result.missingAnchors.length}`);
if (result.missing.length) console.log(result.missing);
if (result.missingAnchors.length) console.log(result.missingAnchors.slice(0, 20));
process.exitCode = result.missing.length || result.missingAnchors.length ? 1 : 0;
