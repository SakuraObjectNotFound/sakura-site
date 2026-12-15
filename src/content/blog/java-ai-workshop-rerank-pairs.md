---
title: "Counting query-document pairs for a cross-encoder"
description: "How many one-on-one interviews are on the reranker’s calendar? A batch contains twelve queries, each retaining the same number of candidates. A cross-encoder scores each query-document pair."
pubDate: 2026-06-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI Engineering"]
featured: false
draft: false
summaryZh: "重排器今天得安排多少场一对一面试？一个搜索批次有 12 个查询，每个查询独立保留相同数量的候选；重排器必须为每一对打分。"
---

Archive date 2026-06-18. First published on 2026-12-12.

A batch contains twelve queries, each retaining the same number of candidates. A cross-encoder scores each query-document pair.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1","8","32"}) {
            System.out.println(12L*Integer.parseInt(s));
        }
    }
}
```

## Check the output

```text
12
96
384
```

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Counting padding waste in a variable-length batch](/blog/java-ai-workshop-pad-waste/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

Pair count describes work volume. Record pair length as long documents can alter throughput.

## A question to consider

The same document is shortlisted for two questions. Can a cross-encoder reuse its first score?
