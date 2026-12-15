---
title: "Estimating payload bytes per embedding"
description: "Weigh the vectors before packing them into an index. Each dimension uses float32. Calculate the numeric payload of one vector before comparing index sizes."
pubDate: 2026-08-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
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

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Computing WER from word-level edits](/blog/java-ai-workshop-edit-wer/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Graph edges, record identifiers and alignment overhead each need a separate count.

## A question to consider

A million 768-dimensional vectors move from four bytes per component to two. How many bytes disappear from the payload, and which index costs remain?
