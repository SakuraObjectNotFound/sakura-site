import formerTitles from './guide-titles.json';
import type { Chapter, Language } from './reader';

export function chapters(body: string | undefined, lang: Language) {
  if (!body?.includes('id="case-')) return;
  const results: Chapter[] = [];
  for (const m of body.matchAll(/<span id="case-([a-z0-9-]+)"><\/span>\s+#{2,3} ([^\n\r]+)/g)) {
    const [, id, heading] = m;
    const original = formerTitles[id as keyof typeof formerTitles]?.[lang === 'zh' ? 1 : 0];
    results.push(original && !heading.includes(original) ? [id, heading, original] : [id, heading]);
  }
  return results.length ? results : undefined;
}
