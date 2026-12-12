import { getCollection } from 'astro:content';
import type { GetStaticPaths, InferGetStaticPropsType } from 'astro';
import { catalogueEntry } from '../../../data/reading';

export const getStaticPaths = (async () => {
  const entries = (await getCollection('reading')).sort((a, b) => a.data.weight - b.data.weight);
  return (['en', 'zh'] as const).map(lang => ({
    params: { lang }, props: { rows: entries.map(entry => catalogueEntry(entry, lang)) },
  }));
}) satisfies GetStaticPaths;

export function GET({ props }: { props: InferGetStaticPropsType<typeof getStaticPaths> }) {
  return Response.json(props.rows);
}
