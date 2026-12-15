"""Rank article excerpts in a local SQLite FTS5 index; never search arbitrary URLs."""
import re
import time
from datetime import datetime, timezone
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


def query_terms(q):
    text = FILLER.sub(" ", SITE_QUERY.sub(" ", RECENT.sub(" ", normalize(q))))
    return list(dict.fromkeys(tokens(text)))[:24]


def retrieve(db, q, lang, limit=3):
    latest = bool(RECENT.search(normalize(q)))
    local_only = bool(SITE_QUERY.search(normalize(q)))
    terms = query_terms(q)
    if not terms and not (latest and (local_only or re.search(r"新闻|消息|动态|news", normalize(q)))):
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
        if re.search(r"今天|今日|\btoday\b", normalize(q)):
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
    rows = db.execute("""
        SELECT docs.source, title, snippet, url, published, checked
        FROM docs JOIN refresh ON docs.source=refresh.source
        WHERE """ + " AND ".join(filters) + " ORDER BY " + order + " LIMIT 100", values)
    ranked = []
    for rank, (source, title, text, url, date, checked) in enumerate(rows):
        local = source == lang
        headline = title if local else source + " " + title
        title_tokens = set(tokens(headline))
        matches = title_tokens | set(tokens(text))
        matched = len(matches.intersection(terms))
        if matched < len(terms) * 0.6 or any(t.isascii() and t not in matches for t in terms):
            continue
        article = not re.search(r"/blog/(?:ai-wheel|ai-catalog|ai-onnx|java-api|java-prob|java-xquery)-", url)
        guide = bool(re.search(r"/blog/(?:ai-guide-|ai-glossary-)|-introduction/$", url))
        topic = bool(set(terms) & set(tokens(url.rsplit("/", 2)[-2])))
        score = (matched, int(article and local), int(set(terms) == title_tokens), int(guide and topic),
                 len(title_tokens.intersection(terms)), int(guide), -rank)
        if latest:
            score = (matched, int(article), int(set(terms) == set(tokens(source))), date, -rank)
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


def passage(hit, q):
    terms = set(query_terms(q))
    sentences = re.split(r"(?<=[。！？])|(?<=[.!?])\s+", hit["text"])
    def relevance(sentence):
        words = set(tokens(sentence))
        definition = re.search(r"协议|是指|称为|定义为|又称|protocol| is a ", sentence, re.I)
        return len(terms & words), bool(definition)
    best = max(range(len(sentences)), key=lambda i: relevance(sentences[i]))
    body = " ".join(sentences[best:best + 2]).strip()[:280]
    return hit["title"] + "\n" + body
