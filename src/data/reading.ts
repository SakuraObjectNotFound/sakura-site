import type { CollectionEntry } from 'astro:content';

export const readingShelves = [
  { id: 'technology', en: 'Technology', zh: '技术研究', enNote: 'Java proposals, internet protocols and AI research', zhNote: 'Java 提案、网络协议与 AI 研究' },
  { id: 'essays', en: 'Essays', zh: '散文', enNote: 'Su Shi’s notebooks and modern essays', zhNote: '苏轼的笔记与现代散文' },
  { id: 'short-fiction', en: 'Short fiction', zh: '短篇小说', enNote: 'Strange tales and modern short stories', zhNote: '聊斋志怪与现代短篇' },
  { id: 'chinese-fables', en: 'Chinese fables', zh: '中国寓言', enNote: 'Liu Ji and classic Chinese fables', zhNote: '刘基《郁离子》与古典寓言' },
] as const;

export type Shelf = (typeof readingShelves)[number];
export type ReadingLanguage = 'en' | 'zh';

type OrderedEntry = { data: { publicDomain: boolean; weight: number } };

export function readingOrder(a: OrderedEntry, b: OrderedEntry) {
  return Number(b.data.publicDomain) - Number(a.data.publicDomain) || a.data.weight - b.data.weight;
}

export function catalogueEntry(entry: CollectionEntry<'reading'>, lang: ReadingLanguage) {
  const d = entry.data;
  const zh = lang === 'zh';
  const excerpt = d.signalZh.includes('节选');
  return {
    href: `${lang === 'zh' ? '/zh' : ''}/reading/${entry.id}/`,
    category: d.category,
    action: d.publicDomain
      ? excerpt ? (zh ? '阅读选段' : 'Read passage') : (zh ? '阅读全文' : 'Read full text')
      : d.category === 'technology' ? (zh ? '阅读文章' : 'Read article') : (zh ? '查看导读' : 'Read guide'),
    title: lang === 'zh' ? d.titleZh : d.titleEn,
    author: lang === 'zh' ? d.bylineZh : d.bylineEn,
    description: lang === 'zh' ? d.descriptionZh : d.descriptionEn,
    signal: lang === 'zh' ? d.signalZh : d.signalEn,
  };
}

export type CatalogueEntry = ReturnType<typeof catalogueEntry>;

export type ReadingLink = { id: string; title: string };

export function readingPaths<T extends { id: string; data: { category: string; weight: number; publicDomain: boolean } }>(entries: T[], title: (entry: T) => string) {
  return readingShelves.flatMap(shelf => {
    const group = entries.filter(entry => entry.data.category === shelf.id).sort(readingOrder);
    const links = group.map(entry => ({ id: entry.id, title: title(entry) }));
    return group.map((entry, i) => ({
      params: { slug: entry.id },
      props: { entry, previous: links[i - 1], next: links[i + 1] },
    }));
  });
}
