import { getCollection } from 'astro:content';
import type { GetStaticPaths, InferGetStaticPropsType } from 'astro';
import { catalogueEntry, readingOrder } from '../../../data/reading';

export const getStaticPaths = (async () => {
  const entries = (await getCollection('reading')).sort(readingOrder);
  return (['en', 'zh'] as const).map(lang => ({
    params: { lang }, props: { rows: entries.map(entry => catalogueEntry(entry, lang)) },
  }));
}) satisfies GetStaticPaths;

export function GET({ props }: { props: InferGetStaticPropsType<typeof getStaticPaths> }) {
  return Response.json(props.rows);
}
