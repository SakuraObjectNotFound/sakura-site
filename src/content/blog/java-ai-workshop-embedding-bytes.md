---
title: "Estimating payload bytes per embedding"
description: "Weigh the vectors before packing them into an index. Each dimension uses float32. Calculate the numeric payload of one vector before comparing index sizes."
pubDate: 2026-08-27
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "AI Engineering"]
featured: false
draft: false
summaryZh: "向量还没装进索引，先称一次净重。每个维度以 float32 表示，先算单个向量的数值载荷，再去比较索引占用。"
---

Archive date 2026-08-27. First published on 2026-12-12.

Each dimension uses float32. Calculate the numeric payload of one vector before comparing index sizes.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"128","768","1536"}) {
            System.out.println(4L*Integer.parseInt(s));
        }
    }
}
```

## Check the output

```text
512
3072
6144
```

## The replacement fits until the cutover

I am migrating a million 768-dimensional vectors from four bytes per component to two. A rollback window requires both versions to coexist. Which number should I circle on the capacity sheet?

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
long elements = 1_000_000L * 768;
long oldBytes = elements * 4, newBytes = elements * 2;
for (long bytes : new long[]{oldBytes, newBytes, oldBytes + newBytes})
    System.out.printf(java.util.Locale.ROOT, "%d %.3f GiB%n",
        bytes, bytes / 1073741824.0);
System.out.println(1_000_000 * 768 * 4);
```

**Additional output**

```text
3072000000 2.861 GiB
1536000000 1.431 GiB
4608000000 4.292 GiB
-1222967296
```

The replacement saves 1,536,000,000 bytes once the old index is gone. During cutover the raw vectors alone require 4.292 GiB. The last line omits the long literal. Assigning that already-overflowed product to a long cannot recover lost bits.

I measure IDs, index structures and temporary build files separately on a representative shard. A paired retrieval test then checks whether the smaller representation changes which documents come back.

## Sources and further reading

- [Check document coverage before switching vector indexes](/blog/java-embedding-index-cutover/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Computing WER from word-level edits](/blog/java-ai-workshop-edit-wer/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Graph edges, record identifiers and alignment overhead each need a separate count.

## A question to consider

A million 768-dimensional vectors move from four bytes per component to two. How many bytes disappear from the payload, and which index costs remain?
