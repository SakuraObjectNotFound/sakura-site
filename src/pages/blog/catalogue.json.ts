import { comparePosts, isRecord, labHref } from '../../data/series.mjs';
import { getCollection } from 'astro:content';
import { postSlug, formatDate as label } from '../../utils';

export async function GET() {
  const posts = (await getCollection('blog', ({ data }) => !data.draft && !data.ai))
    .sort(comparePosts);
  return Response.json(posts.map(post => ({
    href: isRecord(postSlug(post)) ? labHref(postSlug(post), 'en') : `/blog/${postSlug(post)}/`,
    record: isRecord(postSlug(post)) || undefined,
    title: post.data.title,
    description: post.data.description,
    tags: post.data.tags,
    date: post.data.pubDate.toISOString(),
    label: (isRecord(postSlug(post)) ? 'Experiment · ' : post.data.firstPublished ? 'Archive · ' : '') + label(post.data.pubDate),
  })));
}
