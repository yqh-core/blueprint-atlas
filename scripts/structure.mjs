import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const html = await readFile('index.html', 'utf8');
const app = await readFile('src/app.js', 'utf8');
const methodology = await readFile('methodology.html', 'utf8');
const headers = await readFile('_headers', 'utf8');
const ids = [...html.matchAll(/\bid="([A-Za-z][\w:.-]*)"/g)].map(match => match[1]);
const uniqueIds = new Set(ids);
assert.equal(uniqueIds.size, ids.length, 'HTML id attributes must be unique');

const requiredIds = [
  'blueprint-grid', 'filter-row', 'tag-filter-row', 'search-input', 'sort-select', 'evidence-select', 'results-count',
  'empty-state', 'results-status', 'blueprint-dialog', 'dialog-content', 'toast', 'brief-form',
  'generated-prompt', 'prompt-output', 'output-status', 'copy-generated', 'close-output'
];
for (const id of requiredIds) assert.ok(uniqueIds.has(id), `HTML is missing required id: ${id}`);

for (const [, id] of app.matchAll(/document\.querySelector\("#([A-Za-z][\w:.-]*)"\)/g)) {
  assert.ok(uniqueIds.has(id), `Application code references missing static element #${id}`);
}

assert.match(html, /<html lang="en">/, 'HTML language must be declared');
assert.match(html, /name="description"/, 'Search description must exist');
assert.match(html, /name="viewport"/, 'Responsive viewport must exist');
assert.match(html, /rel="icon"/, 'Favicon reference must exist');
assert.match(methodology, /<html lang="en">/, 'Public methodology page language must be declared');
assert.match(methodology, /EVIDENCE LEVELS/i, 'Public methodology page must disclose evidence labels');
assert.ok(headers.includes('X-Frame-Options: SAMEORIGIN'), 'Same-origin runnable demos must be embeddable while cross-origin framing stays blocked');
assert.ok(headers.includes("frame-ancestors 'self'"), 'CSP must permit only same-origin detail-page demo embeds');
assert.ok(!headers.includes("frame-ancestors 'none'"), 'A global frame-ancestors none policy would break the live demos');
console.log(`Structure OK: ${ids.length} unique HTML IDs and application selectors resolved`);
