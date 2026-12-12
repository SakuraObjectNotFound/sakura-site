import { getCollection } from 'astro:content';
import { blogTopics, type ArticleRecord, type Language } from '../../data/reader';
import { postSlug, readingTime } from '../../utils';

export async function getStaticPaths() {
  const [posts, translations, readings] = await Promise.all([
    getCollection('blog', ({data}) => !data.draft),
    getCollection('blogZh', ({data}) => !data.draft),
    getCollection('reading'),
  ]);
  const zhPosts = new Map(translations.map(p => [postSlug(p), p]));
  return (['en', 'zh'] as const).map((lang: Language) => {
    const rows: ArticleRecord[] = [];
    for (const post of posts) {
      const slug = postSlug(post);
      const version = lang === 'zh' ? zhPosts.get(slug) : post;
      if (!version) continue;
      rows.push({id: 'blog:' + slug, title: version.data.title, topics: blogTopics(post.data.tags, post.data.ai),
        date: post.data.pubDate.toISOString().slice(0,10), minutes: readingTime(post.body)});
    }
    for (const entry of readings) {
      rows.push({id: 'reading:' + entry.id, title: lang === 'zh' ? entry.data.titleZh : entry.data.titleEn,
        topics: [entry.data.category], date: '', minutes: readingTime(entry.body)});
    }
    rows.sort((a,b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
    return {params: {lang}, props: {rows}};
  });
}
export function GET({props}: {props: {rows: ArticleRecord[]}}) {
  return Response.json(props.rows);
}
