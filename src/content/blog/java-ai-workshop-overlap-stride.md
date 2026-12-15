---
title: "Computing the next chunk start with overlap"
description: "Two chunks share a few lines. Where should the next cut land? A chunker admits 128 tokens per chunk. The overlap determines how many fresh tokens each following chunk adds."
pubDate: 2026-06-24
firstPublished: 2026-12-12
updatedDate: 2026-12-15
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

## When the last window fits exactly

A footer keeps taking two places in the search results. Reproduce the split on a document of 224 tokens. Use a window of 128 with an overlap of 32 and write down each half-open interval.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
int size = 128, length = 224;
for (int overlap : new int[]{32, 128}) {
    if (overlap < 0 || overlap >= size) {
        System.out.println("invalid");
        continue;
    }
    for (int start = 0; start < length; start += size - overlap) {
        int end = Math.min(start + size, length);
        System.out.println(start + ".." + end);
        if (end == length) break;
    }
}
```

**Additional output**

```text
0..128
96..224
invalid
```

Window two starts at 96 and reaches the end. Testing only the start would produce a third window from 192 to 224, entirely inside the second one. In the other run the stride would be zero. Validation stops the loop before it starts.

Change the length to 225 and the third window earns its place. I check for gaps, at least one fresh token per window and zero windows for an empty document.

## Sources and further reading

- [Deduplicate overlapping retrieval results](/blog/java-rag-duplicate-chunks/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Counting query-document pairs for a cross-encoder](/blog/java-ai-workshop-rerank-pairs/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

An overlap equal to the chunk width gives zero stride. Check that at configuration load time.

## A question to consider

If overlap equals chunk length, where does the next chunk start? Which check should run before the first iteration?
