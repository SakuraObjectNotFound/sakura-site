import { readdir, readFile, rename, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const site = process.env.PUBLIC_SITE_URL || 'https://objectnotfound.top';
// Workers serves the nearest 404.html for an unmatched path.
if ((await readdir('dist/zh')).includes('404') && (await readdir('dist/zh/404')).includes('index.html')) {
  await rename('dist/zh/404/index.html','dist/zh/404.html');
}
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
          .replaceAll('https://objectnotfound.top', replacement);
        if (next !== content) await writeFile(path, next, 'utf8');
      }
    }
  }
  await update('dist/tool');
  await update('dist/play');
  const robots = 'dist/robots.txt';
  const content = await readFile(robots, 'utf8');
  await writeFile(robots, content.replaceAll('https://objectnotfound.top', replacement), 'utf8');
}
