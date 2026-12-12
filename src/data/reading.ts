import type { CollectionEntry } from 'astro:content';

export const readingShelves = [
  { id: 'technology', en: 'Technology', zh: '技术研究', enNote: 'Java proposals, internet protocols and AI research', zhNote: 'Java 提案、网络协议与 AI 研究' },
  { id: 'essays', en: 'Essays', zh: '散文', enNote: 'Su Shi’s notebooks and modern essays', zhNote: '苏轼的笔记与现代散文' },
  { id: 'short-fiction', en: 'Short fiction', zh: '短篇小说', enNote: 'Strange tales and modern short stories', zhNote: '聊斋志怪与现代短篇' },
  { id: 'chinese-fables', en: 'Chinese fables', zh: '中国寓言', enNote: 'Liu Ji and classic Chinese fables', zhNote: '刘基《郁离子》与古典寓言' },
] as const;

export type Shelf = (typeof readingShelves)[number];
export type ReadingLanguage = 'en' | 'zh';

export function catalogueEntry(entry: CollectionEntry<'reading'>, lang: ReadingLanguage) {
  const d = entry.data;
  return {
    href: `${lang === 'zh' ? '/zh' : ''}/reading/${entry.id}/`,
    category: d.category,
    title: lang === 'zh' ? d.titleZh : d.titleEn,
    author: lang === 'zh' ? d.bylineZh : d.bylineEn,
    description: lang === 'zh' ? d.descriptionZh : d.descriptionEn,
    signal: lang === 'zh' ? d.signalZh : d.signalEn,
  };
}

export type CatalogueEntry = ReturnType<typeof catalogueEntry>;

export type ReadingLink = { id: string; title: string };

export function readingPaths<T extends { id: string; data: { category: string; weight: number } }>(entries: T[], title: (entry: T) => string) {
  return readingShelves.flatMap(shelf => {
    const group = entries.filter(entry => entry.data.category === shelf.id).sort((a, b) => a.data.weight - b.data.weight);
    const links = group.map(entry => ({ id: entry.id, title: title(entry) }));
    return group.map((entry, i) => ({
      params: { slug: entry.id },
      props: { entry, previous: links[i - 1], next: links[i + 1] },
    }));
  });
}
