import { readdirSync, readFileSync } from 'node:fs';
import { load } from 'js-yaml';
import { familyOf, isRecord, mergedArticles, mergedReadings } from '../src/data/series.mjs';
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

// Check only the site's editorial text. Source excerpts and shared fixtures can repeat.
const seen = new Map();
function checkUnique(field, slug, text) {
  if (!text?.trim()) return;
  const key = field + '\n' + text.normalize('NFC').trim().replace(/\s+/g, ' ');
  const previous = seen.get(key);
  if (previous) issues.push('Repeated ' + field + ' in ' + previous + ' and ' + slug);
  else seen.set(key, slug);
}
// Translated prose can use different link labels and local paths, but cite the same external material.
function checkReferences(slug, en, zh) {
  const links = body => [...new Set([...body.replace(/```[\s\S]*?```/g, '')
    .matchAll(/\]\((https:\/\/[^)]+)\)/g)].map(match => match[1]))].sort();
  check(JSON.stringify(links(en)) === JSON.stringify(links(zh)), slug + ' mismatched reference links');
}
let sources = 0;
// Titles, link targets and pasted code should not disguise a duplicated explanation.
// Compare within a language. Public-domain transcriptions stay outside the prose check.
function checkProse(field, slug, body) {
  checkUnique(field, slug, body.replace(/```[\s\S]*?```/g, '')
    .replace(/^#+ .*$/gm, '').replace(/\]\([^)]+\)/g, ']')
    .normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, ''));
}
const formerTitles = JSON.parse(readFileSync(new URL('../src/data/guide-titles.json', import.meta.url), 'utf8'));
for (const [id, pair] of Object.entries(formerTitles)) {
  check((mergedArticles.has(id) || mergedReadings.has(id)) && pair.length === 2 && pair.every(s => s.trim()),
    'Invalid search alias ' + id);
}

const readingIds = new Set();
const books = paired('reading', (slug, en, zh) => {
  readingIds.add(slug);
  for (const [id, guide] of mergedReadings) {
    if (guide !== slug) continue;
    check([zh, en].every(entry => entry.body.includes('id="case-' + id + '"')), slug + ' missing section for ' + id);
  }
  const a = en.data, b = zh.data;
  checkReferences(slug, en.body, zh.body);
  if (!b.publicDomain) {
    checkProse('reading en prose', slug, en.body);
    checkProse('reading zh prose', slug, zh.body);
  }
  for (const key of ['category', 'publicDomain', 'sourceUrl']) {
    check(a[key] === b[key], slug + ' mismatched ' + key);
  }
  for (const key of ['title', 'description', 'byline', 'signal', 'sourceLabel', 'readBasis', 'authorNote', 'question']) {
    check(a[key + 'En']?.trim() && b[key]?.trim(), slug + ' needs bilingual ' + key);
    check(a[key + 'Zh'] === b[key], slug + ' stale Chinese ' + key);
  }
  for (const key of ['title', 'authorNote', 'question']) {
    checkUnique('reading en ' + key, slug, a[key + 'En']);
    checkUnique('reading zh ' + key, slug, b[key]);
  }
  if (/^## (?:故事)?原文(?:节选)?\s*$/m.test(zh.body)) {
    check(/^## 白话译文\s*\n+\S/m.test(zh.body), slug + ' missing modern Chinese translation');
  }
  check(/^https:\/\//.test(a.sourceUrl) && a.bylineEn?.trim() && b.byline?.trim() &&
    a.readBasisEn?.trim() && b.readBasis?.trim(), slug + ' needs attribution and a source');
  if (b.publicDomain) {
    checkProse('reading translation en', slug, en.body.split(/^## (?!English translation)/m)[0]);
    const modern = zh.body.split(/^## 白话译文\s*$/m)[1];
    if (modern) checkProse('reading translation zh', slug, modern.split(/^## /m)[0]);
    if (b.title === '落花生') {
      check(decodeURIComponent(b.sourceUrl).includes('許地山'), 'Link to the author-specific edition of 落花生');
    }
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
function checkClosing(slug, lang, body) {
  const parts = body.replace(/```[\s\S]*?```/g, '').split(/^##[ \t]+/m);
  const reflections = lang === 'zh' ? /^读后有感\s*\n+\S/ : /^Reflections?\s*\n+\S/;
  const question = lang === 'zh' ? /^思考\s*\n+\S/ : /^A question to consider\s*\n+\S/;
  check(parts.length >= 3 && reflections.test(parts.at(-2)) && question.test(parts.at(-1)),
    lang + ' ' + slug + ' needs closing reflections followed by a discussion question');
  checkUnique(lang + ' reflection', slug, parts.at(-2)?.replace(/^[^\n]+/, ''));
  checkUnique(lang + ' question', slug, parts.at(-1)?.replace(/^[^\n]+/, ''));
}
for (const [id, guide] of mergedReadings) {
  check(!readingIds.has(id) && readingIds.has(guide), 'Invalid reading merger ' + id + ' → ' + guide);
}

const published = new Set();
const posts = paired('blog', (slug, en, zh) => {
  published.add(slug);
  for (const [from, target] of mergedArticles) {
    if (slug !== target) continue;
    for (const {body} of [zh, en]) {
      check(body.includes('id="case-' + from + '"'), slug + ' missing section for ' + from);
    }
  }
  checkProse('blog en prose', slug, en.body);
  checkProse('blog zh prose', slug, zh.body);
  checkUnique('en title', slug, en.data.title);
  checkUnique('zh title', slug, zh.data.title);
  checkClosing(slug, 'zh', zh.body);
  checkClosing(slug, 'en', en.body);
  check(en.data.summaryZh === zh.data.description, slug + ' stale Chinese summary');
  for (const key of ['pubDate', 'updatedDate', 'firstPublished']) {
    check(String(en.data[key]) === String(zh.data[key]), slug + ' inconsistent ' + key);
  }
  if (!isRecord(slug)) {
    checkReferences(slug, en.body, zh.body);
    const snippets = body => body.match(/```(?:java|python|ts|sql|javascript)\n[\s\S]*?```/g) ?? [];
    check(JSON.stringify(snippets(en.body)) === JSON.stringify(snippets(zh.body)), slug + ' mismatched runnable examples');
    for (const {body, data} of [en, zh]) {
      check(!body.trimStart().startsWith(data.description), slug + ' repeats the summary as the opening');
    }
  }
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

for (const [from, target] of mergedArticles) {
  check(!published.has(from) && published.has(target) && !isRecord(target), 'Invalid merger ' + from + ' → ' + target);
}

console.log('Bilingual entries · ' + (posts - records) + ' articles, ' + records + ' comparison samples, ' +
  books + ' readings (' + sources + ' original sources listed).');
if (issues.length) {
  console.error(issues.length + ' content checks failed\n' + issues.slice(0, 30).join('\n'));
  process.exitCode = 1;
}
