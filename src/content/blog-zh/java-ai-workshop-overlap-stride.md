---
title: "切块重叠时算清下一块起点"
description: "两个切片共用一截，下一刀可别照着上一刀的终点切。分块器每块放 128 个词元。重叠配置会改变每个新块真正增加的词元数。"
pubDate: 2026-06-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI Engineering"]
featured: false
draft: false
---

资料归档日为 2026-06-24，本文首次发布于 2026-12-12。

分块器每块放 128 个词元。重叠配置会改变每个新块真正增加的词元数。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"0","32","96"}) {
            System.out.println(128 - Integer.parseInt(s));
        }
    }
}
```

## 核对输出

```text
128
96
32
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [交叉编码重排需要多少候选对](/zh/blog/java-ai-workshop-rerank-pairs/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

重叠达到块长后步长为零，配置读取阶段就需要检查这个边界。

## 思考

重叠长度等于块长时，下一块的起点在哪里？怎样让循环在第一次切块前发现这个输入？
