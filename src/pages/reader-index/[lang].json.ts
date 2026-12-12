import { getCollection } from 'astro:content';
import { blogTopics, type ArticleRecord, type Language } from '../../data/reader';
import { isRecord } from '../../data/series.mjs';
import { postSlug, readingTime, readingTimeZh } from '../../utils';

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
      rows.push({id: 'blog:' + slug, record: isRecord(slug) || undefined, title: post.data.title, ai: post.data.ai ? true : undefined, topics: blogTopics(original.data.tags, original.data.ai),
        date: post.data.pubDate.toISOString().slice(0,10), minutes: lang === 'zh' ? readingTimeZh(post.body) : readingTime(post.body)});
    }
    for (const entry of lang === 'zh' ? translatedReadings : readings) {
      rows.push({id: 'reading:' + entry.id, title: 'title' in entry.data ? entry.data.title : entry.data.titleEn,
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
