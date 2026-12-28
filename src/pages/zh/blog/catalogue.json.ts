import { comparePosts, isRecord, labHref } from '../../../data/series.mjs';
import { getCollection } from 'astro:content';
import { postSlug, formatDateZh as label } from '../../../utils';

export async function GET() {
  const posts = (await getCollection('blogZh', ({ data }) => !data.draft && !data.ai))
    .sort(comparePosts);
  const translations = await getCollection('blog', ({data}) => !data.draft && !data.ai);
  const terms = new Map(translations.map(post => [postSlug(post), [post.data.title, ...post.data.tags].join(' ')]));
  return Response.json(posts.map(post => ({
    alternate: terms.get(postSlug(post)),
    href: isRecord(postSlug(post)) ? labHref(postSlug(post), 'zh') : `/zh/blog/${postSlug(post)}/`,
    record: isRecord(postSlug(post)) || undefined,
    title: post.data.title,
    description: post.data.description,
    tags: post.data.tags,
    date: post.data.pubDate.toISOString(),
    label: (isRecord(postSlug(post)) ? '实验记录 · ' : post.data.firstPublished ? '归档 · ' : '') + label(post.data.pubDate),
  })));
}
