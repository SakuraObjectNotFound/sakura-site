---
title: "Counting query-document pairs for a cross-encoder"
description: "A batch contains twelve queries, each retaining the same number of candidates. A cross-encoder scores each query-document pair."
pubDate: 2026-06-18
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "AI Engineering"]
featured: false
draft: false
summaryZh: "一个搜索批次有 12 个查询，每个查询独立保留相同数量的候选；重排器必须为每一对打分。"
---

Two questions retrieve five documents each. A shared document is paired with two different questions, so the reranker still sees ten pairs.

## Java 17 · `java Demo.java`

```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1","8","32"}) {
            System.out.println(12L*Integer.parseInt(s));
        }
    }
}
```

**Output**

```text
12
96
384
```

## Counting repeated hits across questions

Two searches ask how to cancel a ticket and when the refund arrives. Both retrieval channels return policy A for the first question. The second question also returns A. How many scoring jobs can we safely keep after deduplication?

[Code and expected output](/downloads/sakura-java-labs-20261215.zip) · Add the following lines at the end of `main`.

```java
record Pair(String query, String doc) {}
var pairs = new java.util.LinkedHashSet<Pair>();
String[][] hits = {{"A","A","B"}, {"A","C"}};
for (int q = 0; q < hits.length; q++) {
    for (String doc : hits[q]) pairs.add(new Pair("q" + q, doc));
}
for (Pair p : pairs) System.out.println(p.query() + "/" + p.doc());
```

**Additional output**

```text
q0/A
q0/B
q1/A
q1/C
```

Five hits contain four distinct scoring jobs. A document-only key leaves three and loses the second question's score for A. A cross-encoder reads both inputs together. The same text can be highly relevant to cancellation steps and barely relevant to refund timing.

Question numbers are local to this request. For reuse across requests include question content, the exact passage revision and the reranker version. Keep the source channels alongside each merged hit for later diagnosis.

## Sources and further reading

- [Merge candidate IDs from separate vector shards](/blog/java-embedding-shard-merge/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Counting padding waste in a variable-length batch](/blog/java-ai-workshop-pad-waste/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

Pair count describes work volume. Record pair length as long documents can alter throughput.

## A question to consider

The same document is shortlisted for two questions. Can a cross-encoder reuse its first score?
