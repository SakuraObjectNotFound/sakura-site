"""Rank article excerpts in a local SQLite FTS5 index; never search arbitrary URLs."""
import re
import time
from datetime import datetime, timezone
from functools import lru_cache
from corpus import normalize, tokens

RECENT = re.compile(r"最新|最近|近期|今天|今日|刚刚|\b(latest|newest|recent|today|news)\b")
SITE_QUERY = re.compile(r"本站|站内|这个网站|网站上|本网站|\bon this site\b")
FILLER = re.compile(
    r"语义搜索|语义检索|语义相近|类似|相似|相关|双语|跨语言|搜索|查找|找找|"
    r"\b(semantic|similar|related|bilingual|search|find|cross-language|articles?|this|site|blog|guides?)\b|"
    r"的?作品|的?作者是谁|的?作者|是谁写的|谁写的|写了哪些|写的|是谁|这本书|这篇文章|是什么意思|请问|请介绍|帮我|说说|讲讲|介绍一下|简单介绍|介绍|解释一下|什么是|是什么|怎么|怎样|如何|为什么|有哪些|有啥|"
    r"告诉我|一下|一下子|这篇|文章|主要|讲了什么|讲了|是什么意思|什么|消息|动态|新闻|发布了|版本|更新|"
    r"\b(author|wrote|of|what|who|why|is|are|the|in|on|to|a|an|how|does|do|tell|me|about|explain|updates?|release[s]?|version)\b"
)


def _terms(normalized):
    text = FILLER.sub(" ", SITE_QUERY.sub(" ", RECENT.sub(" ", normalized)))
    return list(dict.fromkeys(tokens(text)))[:24]


def query_terms(q):
    return _terms(normalize(q))


@lru_cache(maxsize=128)
def _headline_terms(lang, source, digest, headline):
    # Only public, pre-tokenized titles. The source digest changes with each ingest.
    return frozenset(headline.split())


def retrieve(db, q, lang, limit=3):
    normalized = normalize(q)
    latest = bool(RECENT.search(normalized))
    local_only = bool(SITE_QUERY.search(normalized))
    terms = _terms(normalized)
    term_set = set(terms)
    if not terms and not (latest and (local_only or re.search(r"新闻|消息|动态|news", normalized))):
        return []
    filters = ["(lang = ? OR lang = '')"]
    values = [lang]
    if local_only:
        filters = ["lang = ?"]
    if latest:
        if not local_only:
            filters, values = ["lang = ''"], []
        filters.extend(["checked >= ?", "published >= date('now', '-90 days')"])
        values.append(int(time.time()) - 1800)
        if re.search(r"今天|今日|\btoday\b", normalized):
            filters.append("published = date('now')")
    # Keep the site's package diffs and historical rates behind explanatory articles.
    records = " OR ".join("url LIKE '%/blog/" + name + "-%'" for name in (
        "ai-wheel", "ai-catalog", "ai-onnx", "java-api", "java-prob", "java-xquery"))
    if terms:
        filters.append("docs MATCH ?")
        values.append(" OR ".join('"' + term + '"' for term in terms))
        order = "bm25(docs, 12, 1)"
    else:
        order = "published DESC"
    if not latest or local_only:
        order = "(" + records + "), " + order
    # Keep all 100 candidates. Highly repetitive titles can push the best
    # matching guide below the first 50 BM25 results.
    rows = db.execute("""
        SELECT docs.source, title, snippet, url, published, checked, digest, headline, body
        FROM docs JOIN refresh ON docs.source=refresh.source
        WHERE """ + " AND ".join(filters) + " ORDER BY " + order + " LIMIT 100", values)
    ranked = []
    for rank, (source, title, text, url, date, checked, digest, headline, body) in enumerate(rows):
        local = source == lang
        # corpus.ingest already normalized and space-delimited both FTS columns.
        # Test whole terms in the body without allocating thousands of bigrams.
        if len(headline) <= 600 and len(source) <= 32 and digest and len(digest) <= 64:
            title_tokens = _headline_terms(lang, source, digest, headline)
        else:
            title_tokens = frozenset(headline.split())
        missing = term_set - title_tokens
        title_count = len(terms) - len(missing)
        if missing:
            padded = " " + body + " "
            missing = {term for term in missing if " " + term + " " not in padded}
        matched = len(terms) - len(missing)
        if matched < len(terms) * 0.6 or any(t.isascii() for t in missing):
            continue
        article = not re.search(r"/blog/(?:ai-wheel|ai-catalog|ai-onnx|java-api|java-prob|java-xquery)-", url)
        if latest:
            score = (matched, int(article), int(term_set == set(tokens(source))), date, -rank)
        else:
            guide = bool(re.search(r"/blog/(?:ai-guide-|ai-glossary-)|-introduction/$", url))
            topic = guide and not term_set.isdisjoint(tokens(url.rsplit("/", 2)[-2]))
            score = (matched, int(article and local), int(term_set == title_tokens), int(topic),
                     title_count, int(guide), -rank)
        ranked.append((score, {
            "title": title, "url": url, "date": date, "publisher": "Sakura" if local else source,
            "checked": datetime.fromtimestamp(checked, timezone.utc).isoformat() if not local else "",
            "text": text,
        }))
    ranked.sort(key=lambda row: row[0], reverse=True)
    unique = {}
    for _, item in ranked:
        unique.setdefault(item["url"], item)
    return list(unique.values())[:limit]


def passage(hit, q, terms=None):
    if terms is None:
        terms = set(query_terms(q))
    sentences = re.split(r"(?<=[。！？])|(?<=[.!?])\s+", hit["text"])
    def relevance(sentence):
        words = set(tokens(sentence))
        definition = re.search(r"协议|是指|称为|定义为|又称|protocol| is a ", sentence, re.I)
        return len(terms & words), bool(definition)
    best = max(range(len(sentences)), key=lambda i: relevance(sentences[i]))
    body = " ".join(sentences[best:best + 2]).strip()[:280]
    return hit["title"] + "\n" + body
