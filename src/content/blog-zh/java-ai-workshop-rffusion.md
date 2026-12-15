---
title: "逐项读懂倒数名次融合的得分"
description: "两个榜单各有脾气，融合后的分数听谁的？两条检索路径的原始分数不可直接比较。这个练习固定融合常数 60，单独查看每个名次的贡献。"
pubDate: 2026-03-29
firstPublished: 2026-12-12
updatedDate: 2026-12-15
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

## 一张榜单的冠军和两张榜单的亚军

关键词榜把 A 排在第一，B 排在第二。向量榜也把 B 排第二，却根本没召回 A。试着把融合常数从 60 改到 0，看看 A 会不会夺回冠军，再给关键词榜加一份副本。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
for (int k : new int[]{60, 0}) {
    double a = 1.0 / (k + 1);
    double b = 1.0 / (k + 2);
    System.out.printf(Locale.ROOT, "%.5f %.5f%n", a, 2 * b);
    System.out.printf(Locale.ROOT, "%.5f %.5f%n", 2 * a, 3 * b);
}
```

**新增输出**

```text
0.01639 0.03226
0.03279 0.04839
1.00000 1.00000
2.00000 1.50000
```

常数为 60 时，第一和第二每次贡献的差距很小，多一次上榜足以让 B 领先。常数为零时双方打平，若再重复计算关键词榜，A 反而获胜。复制一张榜单相当于暗中增加了这一路的权重。

排查异常时把每篇文档在每路的名次和贡献分别打印出来。约定缺席贡献为零，单路重复文档只取一次，并写下平分时的排序规则。

## 资料与延伸阅读

- [为同分检索结果指定稳定顺序](/zh/blog/java-embedding-tie-order/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [梯度累积怎样换算有效批量](/zh/blog/java-ai-workshop-microbatch/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

同一文档跨列表的贡献需要按稳定文档 ID 相加。这里从一开始计名次。

## 思考

一篇文档在两张榜单都排第二，另一篇只在一张榜单排第一。用本例常数计算，谁排在前面？
