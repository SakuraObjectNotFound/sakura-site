---
title: "Computing the next chunk start with overlap"
description: "Two chunks share a few lines. Where should the next cut land? A chunker admits 128 tokens per chunk. The overlap determines how many fresh tokens each following chunk adds."
pubDate: 2026-06-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI Engineering"]
featured: false
draft: false
summaryZh: "两个切片共用一截，下一刀可别照着上一刀的终点切。分块器每块放 128 个词元。重叠配置会改变每个新块真正增加的词元数。"
---

Archive date 2026-06-24. First published on 2026-12-12.

A chunker admits 128 tokens per chunk. The overlap determines how many fresh tokens each following chunk adds.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"0","32","96"}) {
            System.out.println(128 - Integer.parseInt(s));
        }
    }
}
```

## Check the output

```text
128
96
32
```

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Counting query-document pairs for a cross-encoder](/blog/java-ai-workshop-rerank-pairs/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

An overlap equal to the chunk width gives zero stride. Check that at configuration load time.

## A question to consider

If overlap equals chunk length, where does the next chunk start? Which check should run before the first iteration?
