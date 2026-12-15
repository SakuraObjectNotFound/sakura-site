import { corpus } from '../../data/sakura-corpus';

// Only export the full seed when preparing a private migration package.
export async function getStaticPaths() {
  return process.env.SAKURA_SEED === '1' ? corpus() : [];
}
export function GET({ props }: { props: { rows: unknown[] } }) {
  return Response.json(props.rows);
}
