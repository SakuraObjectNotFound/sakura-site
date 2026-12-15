---
title: "逐项读懂倒数名次融合的得分"
description: "两个榜单各有脾气，融合后的分数听谁的？两条检索路径的原始分数不可直接比较。这个练习固定融合常数 60，单独查看每个名次的贡献。"
pubDate: 2026-03-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI Engineering"]
featured: false
draft: false
---

资料归档日为 2026-03-29，本文首次发布于 2026-12-12。

两条检索路径的原始分数不可直接比较。这个练习固定融合常数 60，单独查看每个名次的贡献。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
import java.util.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1","5","40"}) {
            System.out.println(String.format(Locale.ROOT,"%.5f",1.0/(60+Integer.parseInt(s))));
        }
    }
}
```

## 核对输出

```text
0.01639
0.01538
0.01000
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [梯度累积怎样换算有效批量](/zh/blog/java-ai-workshop-microbatch/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

同一文档跨列表的贡献需要按稳定文档 ID 相加。这里从一开始计名次。

## 思考

一篇文档在两张榜单都排第二，另一篇只在一张榜单排第一。用本例常数计算，谁排在前面？
