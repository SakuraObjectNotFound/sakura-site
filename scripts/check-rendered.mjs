// Check the generated pages and the sitemaps *advertised* in robots.txt.
// Legacy sitemap files may still be served at their old URLs for existing clients.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { isRecord } from '../src/data/series.mjs';
import { sitePublisher } from '../src/data/publisher.mjs';

const site = new URL(process.env.PUBLIC_SITE_URL || 'https://objectnotfound.top');
const publisher = sitePublisher(site, process.env.PUBLIC_ADSENSE_CLIENT);
import { advertising, placementFor, placements } from '../src/data/advertising.mjs';
const plan = advertising(site, process.env);
let units = 0;
const root = 'dist';
const read = file => readFileSync(join(root, file), 'utf8');
const errors = [];
const check = (ok, path, reason) => { if (!ok) errors.push(path + ' — ' + reason); };
const pages = new Set(), indexed = new Set(), urls = new Set(), maps = new Set();
const titles = new Map(), descriptions = new Map();
const contentLinks = [], sections = new Set();

function addMap(url) {
  const map = new URL(url);
  if (map.origin !== site.origin || maps.has(url)) throw Error('Invalid or repeated sitemap ' + url);
  maps.add(url);
  const xml = read(map.pathname);
  for (const [, loc] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    if (xml.includes('<sitemapindex')) addMap(loc);
    else {
      check(!urls.has(loc), loc, 'repeated in sitemap');
      urls.add(loc);
    }
  }
}
for (const [, map] of read('robots.txt').matchAll(/^Sitemap:\s*(\S+)/gmi)) addMap(map);

function unique(group, value, path, label) {
  check(value && !group.has(value), path, label + ' missing or repeated on ' + group.get(value));
  group.set(value, path);
}
for (const file of readdirSync(root, {recursive:true})) {
  if (!file.endsWith('.html')) continue;
  const path = '/' + file.replaceAll('\\', '/').replace(/index\.html$/, '');
  const slug = /^\/(?:zh\/)?blog\/([^/]+)\/$/.exec(path)?.[1];
  check(!slug || !isRecord(slug), path, 'stale standalone record, rebuild into a clean dist');
  const html = read(file);
  for (const [,target] of html.matchAll(/href="\/(?:zh\/)?blog\/([a-z0-9-]+)\/(?:[?#][^"]*)?"/g)) {
    check(!isRecord(target),path,'use the sample link for ' + target);
  }
  for (const [, fragment] of html.matchAll(/\bid="(case-[a-z0-9-]+)"/g)) {
    sections.add(path + '#' + fragment);
  }
  for (const [, href] of html.matchAll(/<a\s[^>]*?\bhref="(\/(?:zh\/)?(?:blog|reading)\/[a-z0-9-]+\/(?:[?#][^"]*)?)"/g)) {
    contentLinks.push([path, href]);
  }
  const head = html.split('</head>', 1)[0];
  const url = new URL(path, site).href;
  pages.add(url);
  const robots = head.match(/<meta name="robots" content="([^"]+)"/)?.[1] || '';
  const canonical = head.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const tags = [...head.matchAll(/<meta name="google-adsense-account" content="([^"]+)"/g)];
  check(publisher ? tags.length === 1 && tags[0][1] === publisher.client : !tags.length, path, 'publisher');
  // No static ad or CMP request, even during the pilot. Only the consent
  // controller may create these scripts after inspecting the current page.
  check(!/adsbygoogle\.js|consent\.cookiebot\.com\/uc\.js|<ins\b[^>]*adsbygoogle/i.test(html),path,'unconditional ad or consent script');
  const anchor = placementFor(plan, path);
  const settings = Boolean(anchor || (plan && /^\/(?:zh\/)?privacy\/$/.test(path)));
  check((html.match(/<div\b[^>]*\sdata-ad-policy\b/g) || []).length === Number(settings), path, 'unexpected ad controls');
  check((html.match(/<section\b[^>]*\sdata-ad-placement=/g) || []).length === Number(!!anchor), path, 'unexpected ad placement');
  if (settings) check(html.includes('data-consent-id="'+plan.cmp+'"') && html.includes('data-ad-withdraw'),path,'consent configuration');
  if (anchor) {
    units++;
    check(html.includes('data-ad-placement="'+anchor+'"') && html.includes('id="'+anchor+'"') &&
      html.includes('data-slot="'+plan.slot+'"') && html.includes('data-client="'+plan.client+'"') &&
      html.includes('?discussion=1#community'), path, 'missing placement or ad-free discussion');
  }
  check((html.match(/<h1(?:\s|>)/g) || []).length === 1, path, 'expected one h1');
  check(!/<img\b(?![^>]*\salt(?:\s|=|\/?>))/.test(html), path, 'image without alt');
  for (const [, data] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    const schema = JSON.parse(data);
    if (schema.datePublished && schema.dateModified) {
      check(Date.parse(schema.dateModified) >= Date.parse(schema.datePublished), path, 'inconsistent publication dates');
    }
  }
  if (path === '/404.html' || path === '/zh/404.html') {
    check(robots.includes('noindex'), path, '404 must be noindex');
    check(html.includes('lang="'+(path.startsWith('/zh/')?'zh-CN':'en')+'"'),path,'404 language');
    continue;
  }
  check(canonical === url, path, 'unexpected canonical');
  const en = path.replace(/^\/zh\//, '/');
  const lang = path === en ? '' : '/zh';
  for (const [tag, target] of [['en', en], ['zh-CN', '/zh' + en], ['x-default', en]]) {
    check(head.includes('hreflang="' + tag + '" href="' + new URL(target, site).href + '"'), path, 'alternate ' + tag);
  }
  check(html.includes('href="' + lang + '/contact/"'), path, 'contact link');
  if (!robots.includes('noindex')) {
    indexed.add(url);
    unique(titles, head.match(/<title>([^<]+)<\/title>/)?.[1], path, 'title');
    unique(descriptions, head.match(/<meta name="description" content="([^"]+)"/)?.[1], path, 'description');
    check(head.includes('property="og:image"'), path, 'missing social image');
  }
}
for (const url of pages) {
  if (url.endsWith('/404.html')) continue;
  const en = new URL(url).pathname.replace(/^\/zh\//, '/');
  check(pages.has(new URL(en, site).href) && pages.has(new URL('/zh' + en, site).href), url, 'missing alternate page');
}
for (const [source, href] of contentLinks) {
  const target = new URL(href, site);
  check(pages.has(new URL(target.pathname, site).href), source, 'link to retired page ' + href);
  if (target.hash.startsWith('#case-')) {
    check(sections.has(target.pathname + target.hash), source, 'missing guide chapter ' + href);
  }
}
for (const url of indexed) check(urls.has(url), url, 'absent from sitemap');
for (const url of urls) check(indexed.has(url), url, 'missing or excluded sitemap target');
check(units === (plan ? Object.keys(placements).length * plan.languages.length : 0), '/', 'pilot article count');
console.log('Consent-gated placements:', units);
if (publisher) check(read('ads.txt').trim() === publisher.seller, '/ads.txt', 'wrong seller');
console.log('Rendered audit:', pages.size, 'pages,', indexed.size, 'indexable,', urls.size, 'sitemap URLs.');
if (!pages.size || !indexed.size || errors.length) throw Error(errors.length + ' rendered checks failed\n' + errors.slice(0, 12).join('\n'));
