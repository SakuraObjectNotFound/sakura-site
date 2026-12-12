import { getCollection } from 'astro:content';

export async function newsMonths(collection: 'blog' | 'blogZh') {
  const posts = await getCollection(collection, ({ data }) => !data.draft && data.ai?.kind === 'news');
  const groups = new Map<string, typeof posts>();
  for (const post of posts) {
    if (post.data.ai?.kind !== 'news') continue;
    const month = post.data.ai.eventDate.toISOString().slice(0,7);
    if (!groups.has(month)) groups.set(month, []);
    groups.get(month)!.push(post);
  }
  return Array.from(groups, ([month, entries]) => ({params: {month}, props: {month, posts: entries}}));
}
