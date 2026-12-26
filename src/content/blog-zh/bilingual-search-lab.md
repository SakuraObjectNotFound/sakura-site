---
title: "双语站内搜索，为什么多加一路向量检索还会退步？"
description: "用本站四个选题对照文字检索和向量检索，观察融合排序在哪些查询上提高或降低了首条结果的质量。"
pubDate: "2026-12-15"
tags: ["技术长文","Search","RAG","Python"]
featured: false
draft: false
updatedDate: "2026-12-26"
---
读者问「远程拖窗口怎么像在拉橡皮筋」，标题写的是「千兆宽带」。另一位读者只输入四个字符「ETag」。第一位需要搜索系统听懂比喻，第二位大概只希望它尊重那四个字符。给两人安排同一套排序，挺考验编辑部的待客之道。

本站后端的检索路径里有 SQLite FTS5，能用词项找文章。我想加语义检索时，最先要做的事情很便宜。准备几道有明确答案的问题，亲手让两份排名发生冲突。这样才能说清楚，多接一路服务到底帮了谁。

## 先把文章缩成四张卡片

从这批新文章中取四个主题。A 讲 HTTP 缓存验证，B 讲照片尺寸与文件大小，C 讲线程池队列，D 讲远程桌面延迟。中英文两个版本先按共同的文章标识合成一张卡，最终展示时再按读者语言选页面。

下表的两份排名是我故意编排的测试输入。它们没有调用向量模型，也不代表本站线上排名。选题来自真实文章，名次由我指定，这样换一台电脑仍能重现同一场争执。程序用短英文标签代表查询。只把 `photo size` 改成自己的问法，变的是打印出来的名字。要做一次可复算的对照，先抄下这行的两份名单，每次只动其中一份。

| 读者的问题 | 希望排首位 | 词项名次 | 语义名次 |
|---|---|---|---|
| ETag 有什么用 | A | A、D | C、A |
| 为什么照片大小差这么多 | B | C、D | B、C |
| 线程池队列满了怎么办 | C | D、C | C、B |
| 远程鼠标拖动卡顿 | D | 无 | D、C |

## 让两份名单各投一票

不同检索器的原始分数各有尺度。一个打出 0.8，另一个打出 12，只看大小很难决定谁更有把握。倒数排名融合给每份名单里的文档按名次记分。第 r 名贡献 `1 / (k + r)`，同一篇的贡献相加，没出现就不给分。

先用常数 60，名次从 1 开始。第一名约得 0.01639，第二名约得 0.01613。两者相差很小，所以同时被两份名单提及的文章很占便宜。这就是待会儿会闯祸的那条规则。

把程序保存成 `rank.py`，用 Python 3.12 运行 `python3 rank.py`。每路先按文章去重，同分按编号排，方便复测。这里的去重保留第一次出现的位置顺序，之后重新连续编号。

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

## 同样答对三题，错的却换了人

终端里每五行是一组，最后一行报成绩。`words` 是词项检索，`meaning` 是语义检索，`both` 是两路融合。每题最多打印两篇，计分只看第一篇。先找三行 `photo size`，看看照片文章 B 哪次排在首位。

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

把 `meaning` 和 `both` 的两份成绩单叠起来，都是三分。问 ETag 的读者原先得翻到第二篇才能找到 A，融合后第一篇就是。可查照片的人，第一篇从 B 变成了讲线程池的 C。

回去看 `photo size` 的两张选票。C 在词项榜排第一，语义榜排第二，得 `1/61 + 1/62 ≈ 0.03252`。B 只有语义榜的一个第一名，得 `1/61 ≈ 0.01639`。

把常数 60 改成 0，C 得 1.5，B 得 1。换成别的非负数呢？两边都有一份第一名，抵掉以后，C 总还多一份第二名。要让 B 赶上来，得查词项检索为什么漏了照片文章，或改变两路权重，或让重排器再读一遍问题和原文。

## 双语站还有一个隐形的重复

同一篇的中英文版、标题摘要、正文里相邻两段，都可能各占一个结果。如果要给读者推荐文章，我会在每路里先按稳定的文章编号合并，再融合。要让助手引用证据时，还要保留具体语言、段落位置和原文版本。合成文章之后把最贴题的那段弄丢，回答依然可能空泛。

真做对比时，我会另外收集中文口语、英文问句、精确标识符和跨语言提问，每组留出没有参与调参的问题。给每题标可接受的文章集合，另留一些站内确实答不了的题。先查前十名里有没有证据，再看第一位是否有用。证据根本没进名单，后面的排序器再卖力也读不到它。

最后记录每题等待时间和两路是否都成功。语义服务超时时，保留关键词结果并记一次降级。把这些慢题直接从测试表里删掉，下一次发布就很可能靠一组格外听话的问题赢得胜利。

## 资料与延伸阅读

[SQLite FTS5 文档](https://sqlite.org/fts5.html) · [Elastic 倒数排名融合](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion)

[手算名次贡献](/zh/blog/java-hybrid-search-replay/#case-java-ai-workshop-rffusion) · [分开验收检索与回答](/zh/blog/evaluate-rag-retrieval-and-answers/)

## 读后有感

两张成绩单都答对三题，我还是想把照片那一行圈出来。搜照片的人听说 ETag 终于排对了，大概只会问一句，那我怎么先看见了线程池？

## 思考

在 `photo size` 这一行，把词项榜从 C、D 换成 B、D，语义榜仍是 B、C。先拿纸算算，B 和 C 各拿到哪几票？重新运行后，看融合榜，四道题里有几道排对了第一名？
