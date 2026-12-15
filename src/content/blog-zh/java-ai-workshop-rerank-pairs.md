---
title: "交叉编码重排需要多少候选对"
description: "重排器今天得安排多少场一对一面试？一个搜索批次有 12 个查询，每个查询独立保留相同数量的候选；重排器必须为每一对打分。"
pubDate: 2026-06-18
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "AI Engineering"]
featured: false
draft: false
---

资料归档日为 2026-06-18，本文首次发布于 2026-12-12。

一个搜索批次有 12 个查询，每个查询独立保留相同数量的候选；重排器必须为每一对打分。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1","8","32"}) {
            System.out.println(12L*Integer.parseInt(s));
        }
    }
}
```

## 核对输出

```text
12
96
384
```

## 重复命中的同一篇文档能少算几次

检索器为“怎么退票”和“退款几天到账”分别召回资料。票务说明 A 在第一个问题下被两路检索同时找到，第二个问题也找到了 A。重排之前去重，送给模型的任务还剩几份？

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
record Pair(String query, String doc) {}
var pairs = new java.util.LinkedHashSet<Pair>();
String[][] hits = {{"A","A","B"}, {"A","C"}};
for (int q = 0; q < hits.length; q++) {
    for (String doc : hits[q]) pairs.add(new Pair("q" + q, doc));
}
for (Pair p : pairs) System.out.println(p.query() + "/" + p.doc());
```

**新增输出**

```text
q0/A
q0/B
q1/A
q1/C
```

五条命中里有四个独立的问答评分任务。只拿文档编号去重会剩三条，第二个问题就失去了 A 的分数。交叉编码器同时读取问题与文档，取消操作的相关性与到账时长的相关性可以相差很远。

这里的问题编号只在一次请求内有效。跨请求复用时，还得区分问题内容、实际送入的段落版本和重排模型版本。保留原来的召回来源，便于解释同一个命中来自哪几路。

## 资料与延伸阅读

- [合并多个分片的候选文档](/zh/blog/java-embedding-shard-merge/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [把变长请求的填充量算成词元](/zh/blog/java-ai-workshop-pad-waste/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

按对数估算工作量时还应记录对的长度，长文档可能改变吞吐。

## 思考

同一篇文档同时进入两个问题的候选集时，重排模型能否复用第一次的分数？
