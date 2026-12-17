import { getCollection } from 'astro:content';
import { postSlug } from '../../../../utils';
import { isRecord } from '../../../../data/series.mjs';
import { sampleOf } from '../../../../data/lab-samples.mjs';

export async function getStaticPaths() {
  const entries = await Promise.all([getCollection('blog'), getCollection('blogZh')]);
  return entries.flat().flatMap(post => {
    const slug = postSlug(post);
    if (post.data.draft || !isRecord(slug)) return [];
    const lang = post.collection === 'blogZh' ? 'zh' : 'en';
    return [{params: {lang, slug}, props: {detail: sampleOf(slug, post).detail}}];
  });
}
export function GET({ props }: {props: {detail:unknown}}) {
  return Response.json(props.detail);
}
