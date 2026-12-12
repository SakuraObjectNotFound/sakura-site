import { getCollection } from 'astro:content';
import { postSlug, formatDateZh as label } from '../../../utils';

export async function GET() {
  const posts = (await getCollection('blogZh', ({ data }) => !data.draft && !data.ai))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || a.id.localeCompare(b.id));
  return Response.json(posts.map(post => ({
    href: `/zh/blog/${postSlug(post)}/`,
    title: post.data.title,
    description: post.data.description,
    tags: post.data.tags,
    date: post.data.pubDate.toISOString(),
    label: (post.data.firstPublished ? '归档 · ' : '') + label(post.data.pubDate),
  })));
}
