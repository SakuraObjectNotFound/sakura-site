import { getCollection } from 'astro:content';
import type { GetStaticPaths, InferGetStaticPropsType } from 'astro';
import { catalogueEntry, readingOrder } from '../../../data/reading';

import { chapters } from '../../../data/guide-chapters';

export const getStaticPaths = (async () => {
  const entries = (await getCollection('reading')).sort(readingOrder);
  const translations = new Map((await getCollection('readingZh')).map(r=>[r.id,r.body]));
  return (['en', 'zh'] as const).map(lang => ({
    params: { lang }, props: { rows: entries.map(entry => ({
      ...catalogueEntry(entry, lang),
      chapters: chapters(lang==='zh'?translations.get(entry.id):entry.body,lang),
    })) },
  }));
}) satisfies GetStaticPaths;

export function GET({ props }: { props: InferGetStaticPropsType<typeof getStaticPaths> }) {
  return Response.json(props.rows);
}
