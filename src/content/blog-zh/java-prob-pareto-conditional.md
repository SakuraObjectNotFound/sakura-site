---
title: "帕累托分布实算：通过第一道门槛后还会走多远"
description: "最低 2 MB、形状参数为 3 的大对象大小模型，两道门槛为 2.5 → 5。只让已越过低门槛的样本投票，约 12.5% 还能越过高门槛。"
pubDate: 2026-07-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

条件概率约为 **12.5%**。

## 用 Java 计算
所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ParetoDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ParetoDistribution(2, 3);
        double value = (1.0 - d.cumulativeProbability(5)) / (1.0 - d.cumulativeProbability(2.5));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.12500000
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · ParetoDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ParetoDistribution.java)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

若先丢掉未过 2.5 的记录，留下的是原样本的 51.2%。能超过 5 的占原样本 6.4%。所以图表里的 12.5% 要把分母标成“已过 2.5 的记录”。

## 思考

已知有 500 条帕累托分布样本超过 2.5，按这个模型估计，其中多少条还会超过 5？
