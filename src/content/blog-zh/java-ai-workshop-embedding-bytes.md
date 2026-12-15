---
title: "给向量索引估算原始载荷"
description: "向量还没装进索引，先称一次净重。每个维度以 float32 表示，先算单个向量的数值载荷，再去比较索引占用。"
pubDate: 2026-08-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI Engineering"]
featured: false
draft: false
---

资料归档日为 2026-08-27，本文首次发布于 2026-12-12。

每个维度以 float32 表示，先算单个向量的数值载荷，再去比较索引占用。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"128","768","1536"}) {
            System.out.println(4L*Integer.parseInt(s));
        }
    }
}
```

## 核对输出

```text
512
3072
6144
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [从词级编辑错误还原 WER](/zh/blog/java-ai-workshop-edit-wer/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

图索引的边、记录 ID 和对齐开销都应另外统计。

## 思考

一百万条 768 维向量从每维四字节改成两字节，原始数据少了多少字节？哪些索引开销仍然保留？
