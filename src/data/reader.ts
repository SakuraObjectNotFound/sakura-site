import { isRecord, labHref, mergedHref, mergedArticles, mergedReadings } from './series.mjs';
import topicLabels from '../../backend/community/reader_topics.json';

export type Language = 'en' | 'zh';
export type Chapter = [id: string, title: string, formerTitle?: string];
export type ArticleRecord = { id: string; aliases?: string; revision?: string; chapters?: Chapter[]; title: string; ai?: boolean; record?: boolean; byline?: string; topics: string[]; date: string; minutes: number };
export type ReaderItem = { article: string; saved: number; seconds: number; last_read: number };
export type ReaderProfile = { member: number; topics: string[]; tracking: boolean; epoch: number; now: number; items: ReaderItem[] };

const libraries = new Map<Language, Promise<ArticleRecord[]>>();
export function loadLibrary(lang: Language) {
  let pending = libraries.get(lang);
  if (!pending) {
    pending = fetch('/reader-index/' + lang + '.json').then(response => {
      if (!response.ok) throw new Error('catalog');
      return response.json() as Promise<ArticleRecord[]>;
    }).catch(error => {
      libraries.delete(lang);
      throw error;
    });
    libraries.set(lang, pending);
  }
  return pending;
}

export const topics: Record<string, string[]> = topicLabels;
export const topicName = (id: string, lang: Language) => topics[id]?.[lang === 'zh' ? 0 : 1] ?? id;
export function articleHref(id: string, lang: Language) {
  const [section, slug] = id.split(':');
  const merged = mergedHref(slug, lang, section);
  if (merged) return merged;
  if (section === 'blog' && isRecord(slug)) return labHref(slug, lang);
  return (lang === 'zh' ? '/zh/' : '/') + section + '/' + slug + '/';
}

const rules: [string, RegExp][] = [
  ['spring', /spring|langchain4j/],
  ['data', /xquery|saxon|commons lang|commons text|commons codec/],
  ['math', /probability|commons math/],
  ['evaluation', /testing|evaluation|metrics/],
  ['training', /onnx|training and inference|transformers/],
  ['models', /model catalog|model apis/],
  ['prompts', /prompt|workflow|chat sessions|structured output/],
  ['search', /retrieval|rag\b|indexing|embeddings|pgvector/],
  ['tools', /model context protocol|\bmcp\b|tool calling|tool connections|tools and skills/],
  ['multimodal', /speech|multimodal|ocr|vision|audio/],
  ['research', /ai research/],
  ['fundamentals', /ai guide|ai glossary|ai pink book|ai practice lab|role skills/],
  ['java', /\bjava\b|jdk|spring/],
  ['sdk', /ai tooling|ai engineering|sdk/],
];
export function blogTopics(tags: string[], ai?: { kind: string; topic?: string }) {
  const values = (tags.join(' | ') + ' ' + (ai?.topic ?? '')).toLowerCase();
  const result = rules.filter(([, re]) => re.test(values)).map(([key]) => key);
  if (ai && ai.kind in topics) result.push(ai.kind);
  return result.length ? result : [ai?.kind === 'news' ? 'research' : 'technology'];
}

// Resolve previous IDs only for existing profiles. Search and suggestions stay canonical.
export function profileIndex(records: ArticleRecord[]) {
  const index = new Map(records.map(row => [row.id, row]));
  for (const [from, to] of mergedArticles) {
    const current = index.get('blog:' + to);
    if (current) index.set('blog:' + from, current);
  }
  for (const [from, to] of mergedReadings) {
    const current = index.get('reading:' + to);
    if (current) index.set('reading:' + from, current);
  }
  return index;
}

export function recommend(records: ArticleRecord[], profile: ReaderProfile, limit = 6) {
  const byId = profileIndex(records);
  const savedWeights = new Map<string, number>();
  const readWeights = new Map<string, number>();
  const seen = new Set<string>();
  for (const item of profile.items) {
    const record = byId.get(item.article);
    if (!record) continue;
    if (item.saved || item.seconds >= 12) seen.add(record.id);
    for (const topic of record.topics) {
      if (item.saved) savedWeights.set(topic, (savedWeights.get(topic) ?? 0) + 1 / record.topics.length);
      if (profile.tracking && item.seconds >= 12) {
        const ageDays = Math.max(0, profile.now - item.last_read) / 86400;
        const attention = Math.min(1, item.seconds / Math.max(60, record.minutes * 60));
        readWeights.set(topic, (readWeights.get(topic) ?? 0) + attention * 0.5 ** (ageDays / 30) / record.topics.length);
      }
    }
  }
  const followed = new Set(profile.topics);
  const weights = Object.fromEntries(Object.keys(topics).map(topic => [topic,
    (followed.has(topic) ? 12 : 0) + 5 * Math.min(1, (savedWeights.get(topic) ?? 0) / 2) +
    2 * Math.min(1, readWeights.get(topic) ?? 0)]));
  const candidates = records.filter(record => !record.record && !seen.has(record.id)).map(record => {
    const matched = [...record.topics].sort((a,b) => weights[b] - weights[a]);
    const topic = matched[0];
    const score = (weights[topic] + (weights[matched[1]] || 0) * 0.12);
    const reason = followed.has(topic) ? 'follow' : savedWeights.has(topic) ? 'save' : 'read';
    return {record, topic, score, reason};
  }).filter(c => c.score > 0)
    .sort((a,b) => b.score - a.score || b.record.date.localeCompare(a.record.date) || a.record.id.localeCompare(b.record.id));
  const result: typeof candidates = [];
  const used = new Map<string, number>();
  while (result.length < limit && candidates.length) {
    const adjusted = (c: typeof candidates[number]) => c.score / (1 + (used.get(c.topic) ?? 0) * 0.2);
    let best = 0;
    for (let i = 1; i < candidates.length; i++) if (adjusted(candidates[i]) > adjusted(candidates[best])) best = i;
    const [next] = candidates.splice(best, 1);
    result.push(next);
    used.set(next.topic, (used.get(next.topic) ?? 0) + 1);
  }
  return result;
}
