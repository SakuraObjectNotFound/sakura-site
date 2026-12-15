import { corpus } from '../../../data/sakura-corpus';
import { isRecord } from '../../../data/series.mjs';

// Serve compact title metadata and small batches of public excerpts to the Worker.
export async function getStaticPaths() {
  return (await corpus()).flatMap(({ params: {lang}, props: {rows} }) => {
    const pages = [];
    const catalog = rows.map(({href, title, date, text}) => {
      const record = isRecord(href.split('/').at(-2)!);
      return [href, title, date, record ? '' : text.slice(0, 140)];
    });
    pages.push({params:{lang, part:'catalog'}, props:{data:catalog}});
    for (let i = 0; i < rows.length; i += 32) {
      pages.push({params:{lang, part:String(i / 32)}, props:{data:rows.slice(i, i+32)}});
    }
    return pages;
  });
}

export function GET({ props }: {props: {data:unknown}}) {
  return Response.json(props.data);
}
