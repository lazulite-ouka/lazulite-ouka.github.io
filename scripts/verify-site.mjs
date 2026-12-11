import {readFileSync, existsSync} from 'node:fs';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
const root = resolve('_site');
const html = readFileSync(resolve(root,'index.html'),'utf8');
assert(!html.includes('{%') && !html.includes('{{'), 'Unrendered Liquid in homepage');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
assert.equal(new Set(ids).size,ids.length,'Duplicate homepage IDs');
for (const m of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
  const url = m[1];
  if (url.startsWith('#')) assert(ids.includes(url.slice(1)), 'Missing anchor: '+url);
  else if (url.startsWith('/')) {
    const local = url.split(/[?#]/)[0];
    assert(existsSync(resolve(root,'.'+local)),'Missing linked path: '+local);
    if (local.endsWith('/')) assert(existsSync(resolve(root,'.'+local,'index.html')), 'Missing page: '+local);
  }
}
assert(html.includes('紅竜'),'Missing dragon alternative text');
assert(html.includes('星空'),'Missing starry-sky alternative text');
assert(html.includes('真実には砂糖をひとさじ'),'Missing series title');
assert(!/href="[^"]*\/works\/day\d+\//.test(html),'Legacy mini game linked from homepage');
if (html.includes('id="game-grid"')) assert(html.includes('aria-live="polite"'),'Missing filter announcement');
console.log('Homepage: rendered templates, unique IDs, internal links and assets verified.');

