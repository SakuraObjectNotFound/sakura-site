---
title: "交叉编码重排需要多少候选对"
description: "重排器今天得安排多少场一对一面试？一个搜索批次有 12 个查询，每个查询独立保留相同数量的候选；重排器必须为每一对打分。"
pubDate: 2026-06-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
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

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [把变长请求的填充量算成词元](/zh/blog/java-ai-workshop-pad-waste/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

按对数估算工作量时还应记录对的长度，长文档可能改变吞吐。

## 思考

同一篇文档同时进入两个问题的候选集时，重排模型能否复用第一次的分数？
