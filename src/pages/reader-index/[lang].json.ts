import { createHash } from 'node:crypto';
import { getCollection } from 'astro:content';
import { chapters } from '../../data/guide-chapters';
import { blogTopics, type ArticleRecord, type Language } from '../../data/reader';
import { isRecord } from '../../data/series.mjs';
import { postSlug, readingTime, readingTimeZh } from '../../utils';

function revision(description: string, body = '') {
  return createHash('sha256').update(description).update('\n').update(body).digest('hex').slice(0, 24);
}

export async function getStaticPaths() {
  const [posts, translations, readings, translatedReadings] = await Promise.all([
    getCollection('blog', ({data}) => !data.draft),
    getCollection('blogZh', ({data}) => !data.draft),
    getCollection('reading'),
    getCollection('readingZh'),
  ]);
  const localized = new Map(translations.map(p=>[postSlug(p),p]));
  const shelves = new Map(readings.map(r=>[r.id,r.data]));
  const originals = new Map(posts.map(p => [postSlug(p), p]));
  return (['en', 'zh'] as const).map((lang: Language) => {
    const rows: ArticleRecord[] = [];
    for (const post of lang === 'zh' ? translations : posts) {
      const slug = postSlug(post);
      const original = originals.get(slug) ?? post;
      const cn=localized.get(slug)?.data;
      rows.push({id: 'blog:' + slug,
        aliases: [lang==='zh'?original.data.title:cn?.title,...original.data.tags,...(cn?.tags??[]),
          !isRecord(slug) && !post.data.ai ? post.data.description : ''].join(' ').trim(),
        revision: isRecord(slug) ? undefined : revision(post.data.description, post.body), chapters: chapters(post.body, lang), record: isRecord(slug) || undefined, title: post.data.title, ai: post.data.ai ? true : undefined, topics: blogTopics(original.data.tags, original.data.ai),
        date: post.data.pubDate.toISOString().slice(0,10), minutes: lang === 'zh' ? readingTimeZh(post.body) : readingTime(post.body)});
    }
    for (const entry of lang === 'zh' ? translatedReadings : readings) {
      const pair=shelves.get(entry.id)!;
      rows.push({id: 'reading:' + entry.id,
        aliases: lang==='zh'?pair.titleEn+' '+pair.bylineEn:pair.titleZh+' '+pair.bylineZh,
        revision: revision('description' in entry.data ? entry.data.description : entry.data.descriptionEn, entry.body), chapters: chapters(entry.body, lang), title: 'title' in entry.data ? entry.data.title : entry.data.titleEn,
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
