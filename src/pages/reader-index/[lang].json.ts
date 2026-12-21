import { getCollection } from 'astro:content';
import formerTitles from '../../data/guide-titles.json';
import { blogTopics, type ArticleRecord, type Chapter, type Language } from '../../data/reader';
import { isRecord } from '../../data/series.mjs';
import { postSlug, readingTime, readingTimeZh } from '../../utils';

function chapters(body: string | undefined, lang: Language) {
  if (!body?.includes('id="case-')) return;
  const results: Chapter[] = [];
  for (const m of body.matchAll(/<span id="case-([a-z0-9-]+)"><\/span>\s+## ([^\n\r]+)/g)) {
    const [, id, heading] = m;
    const original = formerTitles[id as keyof typeof formerTitles]?.[lang === 'zh' ? 1 : 0];
    results.push(original && !heading.includes(original) ? [id, heading, original] : [id, heading]);
  }
  return results.length ? results : undefined;
}

export async function getStaticPaths() {
  const [posts, translations, readings, translatedReadings] = await Promise.all([
    getCollection('blog', ({data}) => !data.draft),
    getCollection('blogZh', ({data}) => !data.draft),
    getCollection('reading'),
    getCollection('readingZh'),
  ]);
  const originals = new Map(posts.map(p => [postSlug(p), p]));
  return (['en', 'zh'] as const).map((lang: Language) => {
    const rows: ArticleRecord[] = [];
    for (const post of lang === 'zh' ? translations : posts) {
      const slug = postSlug(post);
      const original = originals.get(slug) ?? post;
      rows.push({id: 'blog:' + slug, chapters: chapters(post.body, lang), record: isRecord(slug) || undefined, title: post.data.title, ai: post.data.ai ? true : undefined, topics: blogTopics(original.data.tags, original.data.ai),
        date: post.data.pubDate.toISOString().slice(0,10), minutes: lang === 'zh' ? readingTimeZh(post.body) : readingTime(post.body)});
    }
    for (const entry of lang === 'zh' ? translatedReadings : readings) {
      rows.push({id: 'reading:' + entry.id, chapters: chapters(entry.body, lang), title: 'title' in entry.data ? entry.data.title : entry.data.titleEn,
        byline: 'byline' in entry.data ? entry.data.byline : entry.data.bylineEn,
        topics: [entry.data.category], date: '', minutes: lang === 'zh' ? readingTimeZh(entry.body) : readingTime(entry.body)});
    }
    rows.sort((a,b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
    return {params: {lang}, props: {rows}};
  });
}
export function GET({props}: {props: {rows: ArticleRecord[]}}) {
  return Response.json(props.rows);
}
