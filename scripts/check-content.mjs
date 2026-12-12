import { readdirSync, readFileSync } from 'node:fs';
import { load } from 'js-yaml';
import { familyOf, isRecord } from '../src/data/series.mjs';
import { publisherIdentity } from '../src/data/publisher.mjs';

publisherIdentity(process.env.PUBLIC_ADSENSE_CLIENT);
const originals = JSON.parse(readFileSync(new URL('reading-sources.json', import.meta.url), 'utf8'));
const issues = [];
const check = (ok, message) => { if (!ok) issues.push(message); };

function entries(folder) {
  const dir = 'src/content/' + folder + '/';
  const result = new Map();
  for (const file of readdirSync(dir, {recursive: true})) {
    if (!/\.mdx?$/.test(file)) continue;
    const slug = file.replaceAll('\\', '/').replace(/\.mdx?$/, '');
    const text = readFileSync(dir + file, 'utf8').replaceAll('\r\n', '\n');
    const header = /^---\n([\s\S]*?)\n---\n/.exec(text);
    if (!header) throw new Error('Missing frontmatter in ' + file);
    const data = load(header[1]);
    if (!data.draft) result.set(slug, {data, body: text.slice(header[0].length)});
  }
  return result;
}

function paired(folder, fn) {
  const en = entries(folder);
  const zh = entries(folder + '-zh');
  for (const slug of new Set([...en.keys(), ...zh.keys()])) {
    if (!zh.has(slug) || !en.has(slug)) issues.push('Missing translation for ' + slug);
    else fn(slug, en.get(slug), zh.get(slug));
  }
  return en.size;
}

let sources = 0;
const books = paired('reading', (slug, en, zh) => {
  const a = en.data, b = zh.data;
  for (const key of ['category', 'publicDomain', 'sourceUrl']) {
    check(a[key] === b[key], slug + ' mismatched ' + key);
  }
  check(/^https:\/\//.test(a.sourceUrl) && a.bylineEn?.trim() && b.byline?.trim() &&
    a.readBasisEn?.trim() && b.readBasis?.trim(), slug + ' needs attribution and a source');
  if (b.publicDomain) {
    sources++;
    check(originals[slug] === b.sourceUrl, slug + ' requires a source review before publishing the original');
  } else if (b.category !== 'technology') {
    for (const {body} of [en, zh]) {
      check(!/^#+\s*(?:原文|作品全文|全文|original text|full text)\s*$|^> .{120}/im.test(body),
        slug + ' needs a quotation or permissions review');
    }
  }
});

// Compare prose after removing code blocks, link destinations and formatting.
// Character shingles work in both languages without a word segmentation dictionary.
function shingles(body) {
  const text = body.replace(/```[\s\S]*?```/g, '').replace(/\]\([^)]+\)/g, ']')
    .toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  const parts = new Set();
  for (let i = 11; i <= text.length; i++) parts.add(text.slice(i - 11, i));
  return parts;
}
const compared = {en: [], zh: []};
function checkSimilarity(lang, slug, body) {
  const current = shingles(body);
  for (const [id, other] of compared[lang]) {
    const [small, large] = current.size < other.size ? [current, other] : [other, current];
    if (small.size < large.size * .8) continue;
    const threshold = (small.size + large.size) * .8 / 1.8;
    let common = 0, remaining = small.size;
    for (const s of small) {
      if (large.has(s)) common++;
      if (--remaining + common < threshold) break;
    }
    check(common < threshold, lang + ' review similar prose in ' + slug + ' and ' + id);
  }
  compared[lang].push([slug, current]);
}
let records = 0;
const posts = paired('blog', (slug, en, zh) => {
  const family = familyOf(slug);
  if (family) {
    const blocks = s => s.match(/```[\s\S]*?```/g) || [];
    check(JSON.stringify(blocks(en.body)) === JSON.stringify(blocks(zh.body)), 'Check bilingual code in ' + slug);
  }
  if (isRecord(slug)) {
    records++;
    check([en, zh].every(item => item.body.includes('](https://')), slug + ' needs a reference');
    return;
  }
  checkSimilarity('en', slug, en.body);
  checkSimilarity('zh', slug, zh.body);
});

console.log('Bilingual entries · ' + posts + ' posts (' + records + ' reference records), ' +
  books + ' readings (' + sources + ' original sources listed).');
if (issues.length) {
  console.error(issues.length + ' content checks failed\n' + issues.slice(0, 30).join('\n'));
  process.exitCode = 1;
}
