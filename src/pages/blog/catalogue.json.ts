import { comparePosts, isRecord, labHref } from '../../data/series.mjs';
import { getCollection } from 'astro:content';
import { postSlug, formatDate as label } from '../../utils';

export async function GET() {
  const posts = (await getCollection('blog', ({ data }) => !data.draft && !data.ai))
    .sort(comparePosts);
  const translations = await getCollection('blogZh', ({data}) => !data.draft && !data.ai);
  // Older translations use Engineering instead of Deep dives. Keep the original tag too.
  const longReads = new Set(translations.filter(post=>post.data.tags.includes('技术长文')).map(post=>postSlug(post)));
  const terms = new Map(translations.map(post => [postSlug(post), [post.data.title, ...post.data.tags].join(' ')]));
  return Response.json(posts.map(post => ({
    alternate: terms.get(postSlug(post)),
    href: isRecord(postSlug(post)) ? labHref(postSlug(post), 'en') : `/blog/${postSlug(post)}/`,
    record: isRecord(postSlug(post)) || undefined,
    title: post.data.title,
    description: post.data.description,
    tags: longReads.has(postSlug(post)) && !post.data.tags.includes('Deep dives')
      ? [...post.data.tags, 'Deep dives'] : post.data.tags,
    date: post.data.pubDate.toISOString(),
    label: (isRecord(postSlug(post)) ? 'Experiment · ' : post.data.firstPublished ? 'Archive · ' : '') + label(post.data.pubDate),
  })));
}
