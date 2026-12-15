---
title: "从词级编辑错误还原 WER"
description: "转写稿少听一个词又多送一个词，能抵消吗？一段参考转写有 20 个词。替换、删除和插入各算一次，输入是这些词级错误的总数。"
pubDate: 2026-08-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI Engineering"]
featured: false
draft: false
---

资料归档日为 2026-08-20，本文首次发布于 2026-12-12。

一段参考转写有 20 个词。替换、删除和插入各算一次，输入是这些词级错误的总数。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
import java.util.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"0","3","25"}) {
            System.out.println(String.format(Locale.ROOT,"%.2f",Integer.parseInt(s)/20.0));
        }
    }
}
```

## 核对输出

```text
0.00
0.15
1.25
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [把平均负对数似然换为困惑度](/zh/blog/java-ai-workshop-log-proba/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

大量插入时 WER 可以大于一；强行裁到 100% 会掩盖过长转写。

## 思考

参考文本有 20 个词。假如 25 处错误全是插入，转写稿共有多少个词？还能把 1.25 理解成错词的占比吗？
