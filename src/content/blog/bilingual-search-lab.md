---
title: "When combining two search rankings makes one answer worse"
description: "Compare lexical and vector search on four site topics and see where fusion helps or hurts the top result."
pubDate: "2026-12-15"
tags: ["Deep dives","Search","RAG","Python"]
summaryZh: "用本站四个选题对照文字检索和向量检索，观察融合排序在哪些查询上提高或降低了首条结果的质量。"
featured: false
draft: false
updatedDate: "2026-12-26"
---
One reader asks why dragging a remote window feels like pulling a rubber band. The headline mentions gigabit broadband. Another reader types four characters, ETag. The first would like a search engine that understands a metaphor. The second would appreciate some respect for those four characters.

The search backend here uses SQLite FTS5 to find terms in articles. Before adding semantic search, there is a cheap experiment I like. Prepare questions with clear answers and make two rankings disagree on purpose. It becomes much easier to say which readers benefit from another service.

## Reduce the library to four cards

Take four subjects from this collection. A covers HTTP cache validation, B covers photo dimensions and file size, C covers thread pool queues and D covers remote desktop latency. Group the English and Chinese versions under a common article ID. Choose the displayed language later.

I constructed both rankings below as test inputs. No vector model produced them, and they say nothing about live rankings. The subjects are real articles. Prescribing the order makes the same disagreement reproducible on a different machine. The code uses short query labels.

| Question | Desired first result | Term ranking | Semantic ranking |
|---|---|---|---|
| What does ETag do? | A | A, D | C, A |
| Why are the photo sizes so different? | B | C, D | B, C |
| What happens when a pool queue fills? | C | D, C | C, B |
| Why does my remote mouse lag? | D | None | D, C |

## Give each list a vote

Raw retrieval scores live on different scales. A score of 0.8 from one system and 12 from another tell us little about their relative confidence. Reciprocal rank fusion gives an article at rank r a contribution of `1 / (k + r)`. Sum its contributions and give it nothing for an absent list.

Start ranks at one and set the constant to 60. First place earns about 0.01639 and second earns 0.01613. That small gap rewards an article mentioned by both lists. This is the rule about to get us into trouble.

Changing the label `photo size` changes the printed name only. To test the ranking logic, copy both lists for that row and change one list at a time.

Save the program as `rank.py` and run `python3 rank.py` with Python 3.12. Each list keeps the first occurrence of a document, then assigns consecutive ranks to the survivors. Equal scores break by ID for repeatability.

```python
from collections import defaultdict

def fuse(*lists, k=60):
    scores = defaultdict(float)
    for results in lists:
        for rank, doc in enumerate(dict.fromkeys(results), 1):
            scores[doc] += 1 / (k + rank)
    return sorted(scores, key=lambda doc: (-scores[doc], doc))

cases = [
    ("ETag", "A", ["A", "D"], ["C", "A"]),
    ("photo size", "B", ["C", "D"], ["B", "C"]),
    ("queue full", "C", ["D", "C"], ["C", "B"]),
    ("mouse lag", "D", [], ["D", "C"]),
]

for mode in ("words", "meaning", "both"):
    hits = 0
    for query, gold, words, meaning in cases:
        ranked = {"words": words, "meaning": meaning,
                  "both": fuse(words, meaning)}[mode]
        hits += gold in ranked[:1]
        print(query, ranked[:2])
    print(mode, hits, "/", len(cases))
```

## Three correct answers, a different loser

Read the output in groups of five lines. Each group ends with a score for term search (`words`), semantic search (`meaning`) or fusion (`both`). You see up to two results per query. Only the first counts towards the score. Find the three `photo size` lines and check when B, the photo article, comes first.

```text
ETag ['A', 'D']
photo size ['C', 'D']
queue full ['D', 'C']
mouse lag []
words 1 / 4
ETag ['C', 'A']
photo size ['B', 'C']
queue full ['C', 'B']
mouse lag ['D', 'C']
meaning 3 / 4
ETag ['A', 'C']
photo size ['C', 'B']
queue full ['C', 'D']
mouse lag ['D', 'C']
both 3 / 4
```

Compare `meaning` with `both`. Each scored three out of four. The reader looking up ETag used to have to open the second article to find A. Fusion puts it first. For the reader asking about photos, the top result changed from B to C, an article about thread pools.

Look at the two ballots for `photo size`. First in term search and second in semantic search give C a score of `1/61 + 1/62 ≈ 0.03252`. B has a single first place in semantic search, worth `1/61 ≈ 0.01639`.

Set the constant to zero and C gets 1.5 to B’s 1. What about another nonnegative value? Cancel the identical first-place votes. C always has a second-place vote left over. To bring B back, investigate why term search missed the photo article, adjust the relative weights or let a reranker read the question and passages again.

## A quiet source of duplicates in a bilingual library

An English page, its Chinese edition, the summary and two adjacent passages might all occupy separate results. For article recommendations I would group by stable article ID within each list before fusion. For evidence in an answer I also need the exact language, passage location and source revision. Losing the best paragraph during grouping can still leave the assistant with little to say.

For a real evaluation I would gather colloquial Chinese, English questions, exact identifiers and cross-language queries. Reserve unseen questions in each group. Label a set of acceptable articles per query and keep some genuinely unanswerable questions. First ask whether evidence appears anywhere in the top ten. Then check whether the first hit helps. A reranker cannot read a document that never made the list.

Finally record waiting time and which routes succeeded per question. If semantics times out, keep the keyword results and record a degraded run. Quietly dropping slow queries can win the next release a suspiciously cooperative test set.

## Sources and further reading

[SQLite FTS5](https://sqlite.org/fts5.html) · [Elastic on reciprocal rank fusion](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion)

[Working out rank contributions](/blog/java-hybrid-search-replay/#case-java-ai-workshop-rffusion) · [Evaluating retrieval and answers](/blog/evaluate-rag-retrieval-and-answers/)

## Reflections

Both scorecards get three questions right. I’d still circle the photo row. Hearing that ETag is finally in the right place leaves the person looking for photos with one question. Why am I reading about thread pools?

## A question to consider

In the `photo size` row, change the term list from C, D to B, D and leave the semantic list at B, C. Which votes do B and C get now? Run the program again. After fusion, how many of the four questions have the right article in first place?
