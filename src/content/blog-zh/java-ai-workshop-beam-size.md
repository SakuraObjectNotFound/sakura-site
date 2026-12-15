---
title: "束搜索扩展一步会产生多少候选"
description: "晋级名单没出来，候选席先挤满了。一步解码保留 4 条活跃假设，每条只取前 k 个后继。排序剪枝之前先数这批候选。"
pubDate: 2026-12-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI Engineering"]
featured: false
draft: false
---

资料归档日为 2026-12-03，本文首次发布于 2026-12-12。

一步解码保留 4 条活跃假设，每条只取前 k 个后继。排序剪枝之前先数这批候选。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1","4","16"}) {
            System.out.println(4*Integer.parseInt(s));
        }
    }
}
```

## 核对输出

```text
4
16
64
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [因果注意力实际允许多少位置对](/zh/blog/java-ai-workshop-attention-tri/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

已经终止的假设通常有单独的处理路径，要从活跃数里区分出去。

## 思考

四条路径中有一条已经结束。如果每条活跃路径扩展四次，下一轮需要给多少个新候选打分？
