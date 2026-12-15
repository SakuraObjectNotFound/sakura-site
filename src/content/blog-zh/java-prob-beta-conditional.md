---
title: "贝塔分布实算：通过第一道门槛后还会走多远"
description: "取值在 0 到 1 的转化率，形状参数分别为 2 和 5，两道门槛为 0.2 → 0.5。只让已越过低门槛的样本投票，约 16.689301% 还能越过高门槛。"
pubDate: 2026-08-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

条件概率约为 **16.689301%**。

## 用 Java 计算
所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.BetaDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new BetaDistribution(2, 5);
        double value = (1.0 - d.cumulativeProbability(0.5)) / (1.0 - d.cumulativeProbability(0.2));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.16689301
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · BetaDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/BetaDistribution.java)
- [贝塔分布实算：换算一千个窗口的超限次数期望](/zh/blog/java-prob-beta-overflow/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

若先丢掉未过 0.2 的记录，留下的是原样本的 65.536%。能超过 0.5 的占原样本 10.9375%。所以图表里的 16.6893005% 要把分母标成“已过 0.2 的记录”。

## 思考

已知有 500 条贝塔分布样本超过 0.2，按这个模型估计，其中多少条还会超过 0.5？
