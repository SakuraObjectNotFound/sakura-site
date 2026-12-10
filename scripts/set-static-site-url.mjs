import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const site = process.env.PUBLIC_SITE_URL || 'https://sakura-site.objectnotfound6.workers.dev';
if (site) {
  const parsed = new URL(site);
  if (parsed.protocol !== 'https:' || parsed.pathname !== '/' || parsed.search || parsed.hash) {
    throw new Error('PUBLIC_SITE_URL must be an HTTPS origin.');
  }
  const replacement = parsed.origin;
  async function update(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const path = join(directory, entry.name);
      if (entry.isDirectory()) await update(path);
      else if (/\.(html|xml|txt)$/.test(entry.name)) {
        const content = await readFile(path, 'utf8');
        const next = content
          .replaceAll('https://zhongjiarong.eu.cc', replacement)
          .replaceAll('https://home.zhongjiarong.eu.cc/', replacement + '/play/');
        if (next !== content) await writeFile(path, next, 'utf8');
      }
    }
  }
  await update('dist/tool');
  await update('dist/play');
  const robots = 'dist/robots.txt';
  const content = await readFile(robots, 'utf8');
  await writeFile(robots, content.replaceAll('https://zhongjiarong.eu.cc', replacement), 'utf8');
}
