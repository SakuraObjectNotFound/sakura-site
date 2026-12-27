// Keep strict script/style CSP on the toolbox and arcade. Use one fingerprinted
// stylesheet per utility section. On article pages share one cacheable CSS bundle.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { transform } from 'esbuild';

import { publicAssets } from './public-assets.mjs';
const dir = 'dist';
const assets = await publicAssets(dir);
const files = new Map();
const bundles = new Map();
const link = /<link rel="stylesheet" href="(\/(?:_astro|assets|play\/assets|tool\/assets)\/[^"]+\.css)">/g;
const load = path => {
  if (!files.has(path)) files.set(path, readFileSync(join(dir,path),'utf8'));
  return files.get(path);
};
for (const file of readdirSync(dir,{recursive:true})) {
  if (!file.endsWith('.html')) continue;
  const path = file.replaceAll('\\','/').replace(/^zh\//,'');
  const html = assets.html(load(file),file.startsWith('zh')?'zh':'en');
  // Small imports may be inlined by Astro. These routes allow only the
  // single fingerprinted directory style inserted below.
  if (/^(?:tool|play)\//.test(path) && /<style[\s>]/i.test(html)) {
    throw Error('Unexpected inline style on restricted page ' + path);
  }
  const links = [...html.matchAll(link)];
  if (!links.length) { writeFileSync(join(dir,file),html); continue; }
  const css = links.map(m => load(m[1])).join('\n');
  if (/url\(\s*['"]?(?!\/|data:|https:|#)[a-zA-Z.]/i.test(css) || css.includes('@import')) continue;
  const key = links.map(m => m[1]).join(',');
  if (!bundles.has(key)) {
    const compressed = (await transform(assets.styles(css), {loader:'css', minify:true, legalComments:'inline',target:'es2020'})).code.trim();
    const hash = createHash('sha256').update(compressed).digest('hex').slice(0,16);
    const href = '/_astro/screen-'+hash+'.css';
    writeFileSync(join(dir,href),compressed);
    bundles.set(key,{href,compressed});
  }
  const {href,compressed} = bundles.get(key);
  if(html.includes('/design/prints.webp')||compressed.includes('/design/prints.webp')){
    throw Error('Unsplit illustration sheet on '+path);
  }
  // Entry pages benefit from avoiding a round trip. Deep links and article
  // series reuse the same long-lived stylesheet across navigations.
  const landing = /^(?:blog\/|ai\/(?:news\/)?)?index\.html$/.test(path);
  const replacement = landing ? '<style>'+compressed+'</style>' : '<link rel="stylesheet" href="'+href+'">';
  let i = 0;
  const next = html.replace(link,()=>i++ === 0 ? replacement : '');
  writeFileSync(join(dir,file),next);
}
// The two directories are entry points. Permit only the exact style bytes
// built for each path, keeping the script policy and nested routes unchanged.
let policies = load('_headers');
for (const prefix of ['', 'zh/']) {
  for (const section of ['tool','play']) {
    const page = prefix + section + '/index.html';
    const html = readFileSync(join(dir,page),'utf8');
    const match = html.match(/<link rel="stylesheet" href="(\/_astro\/screen-[a-f0-9]+\.css)">/);
    if (!match) throw Error('No directory stylesheet on ' + page);
    const css = load(match[1]);
    if (/<\/style/i.test(css)) throw Error('Unexpected CSS content on ' + page);
    const hash = createHash('sha256').update(css).digest('base64');
    const selector = '/' + prefix + section + '/*';
    const block = policies.split(/\r?\n(?=\/)/).find(s => s.startsWith(selector+'\n') || s.startsWith(selector+'\r\n'));
    if (!block?.includes("style-src 'self';")) throw Error('Missing style policy for ' + selector);
    policies = policies.replace(block,block.replace("style-src 'self';","style-src 'self' 'sha256-"+hash+"';"));
    writeFileSync(join(dir,page),html.replace(match[0],()=>'<style>'+css+'</style>'));
  }
}
writeFileSync(join(dir,'_headers'),policies);
console.log('Screen styles:', bundles.size, 'combinations');

// Utilities forbid fetch (connect-src 'none'). Their on-demand search uses a
// same-origin static module containing only the two public catalogue files.
for (const lang of ['en','zh']) {
  const records=load('reader-index/'+lang+'.json');
  const extras=load('discovery/'+lang+'.json');
  writeFileSync(join(dir,'discovery',lang+'.js'), 'export default ['+records+','+extras+'];');
}
