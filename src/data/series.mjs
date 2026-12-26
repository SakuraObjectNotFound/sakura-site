import { blogGuides, readingGuides } from './guides.mjs';

function aliases(guides) {
  return Object.entries(guides).flatMap(([slug, former]) => former.map(id => [id, slug]));
}

export const mergedReadings = new Map(aliases(readingGuides));

// One reader ID per historic sample, one public comparison page per family.
export function labHref(slug, lang) {
  return (lang === 'zh' ? '/zh' : '') + '/labs/' + familyOf(slug) + '/?case=' + slug;
}

export function comparePosts(a, b) {
  const rank = entry => {
    const slug = entry.id.replace(/^(en|zh)\//, '').replace(/\.mdx?$/, '');
    return isRecord(slug) ? 2 : slug.startsWith('energy-') ? 1 : 0;
  };
  return rank(a) - rank(b) || b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || a.id.localeCompare(b.id);
}

export const series = {
  'java-api': ['Java 边界测试', 'Java boundary tests'],
  'java-xquery': ['XQuery 查询结果', 'XQuery results'],
  'java-prob': ['概率计算', 'Probability calculations'],
  'ai-onnx': ['ONNX 算子对照', 'ONNX operators'],
  'ai-wheel': ['Python 包升级', 'Python package upgrades'],
  'ai-catalog': ['模型历史费率', 'Historical model rates'],
};

export function familyOf(slug) {
  return Object.keys(series).find(prefix => slug.startsWith(prefix + '-'));
}

export function isRecord(slug) {
  return Boolean(familyOf(slug)) && !/^(?:java-prob-lognormal-exceed$|ai-onnx-(?:flatten-|thresholdedrelu))/.test(slug);
}

export function excludedPage(url) {
  const path = new URL(url, 'https://example.org').pathname.replace(/^\/zh(?=\/)/, '');
  const slug = /^\/blog\/([^/]+)\/?$/.exec(path)?.[1];
  return (slug && isRecord(slug)) || /^\/labs\/[^/]+\/?$/.test(path) || /^\/(?:account|admin|404)\/?$/.test(path);
}

// Historical article IDs remain valid for bookmarks and their discussion threads.
export const mergedArticles = new Map([
  ...aliases(blogGuides),
  ['ai-onnx-flatten-axis0', 'ai-onnx-flatten-axis1'],
  ['ai-onnx-flatten-axis2', 'ai-onnx-flatten-axis1'],
  ['ai-onnx-flatten-axis3', 'ai-onnx-flatten-axis1'],
  ['ai-onnx-flatten-default-axis', 'ai-onnx-flatten-axis1'],
  ['ai-onnx-flatten-negative-axis4', 'ai-onnx-flatten-axis1'],
  ['ai-onnx-thresholdedrelu-default', 'ai-onnx-thresholdedrelu'],
  ['ai-onnx-thresholdedrelu-example', 'ai-onnx-thresholdedrelu'],
  ['java-extract-cents', 'java-workshop-money-scale'],
]);

export function mergedHref(slug, lang, section = 'blog') {
  const aliases = section === 'blog' ? mergedArticles : section === 'reading' ? mergedReadings : null;
  const target = aliases?.get(slug);
  if (target) return (lang === 'zh' ? '/zh' : '') + '/' + section + '/' + target + '/?from=' + slug + '#case-' + slug;
}
