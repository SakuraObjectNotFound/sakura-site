import { getCollection } from 'astro:content';
import { postSlug, formatDate as label } from '../../utils';

export async function GET() {
  const posts = (await getCollection('blog', ({ data }) => !data.draft && !data.ai))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || a.id.localeCompare(b.id));
  return Response.json(posts.map(post => ({
    href: `/blog/${postSlug(post)}/`,
    title: post.data.title,
    description: post.data.description,
    tags: post.data.tags,
    date: post.data.pubDate.toISOString(),
    label: (post.data.firstPublished ? 'Archive · ' : '') + label(post.data.pubDate),
  })));
}
