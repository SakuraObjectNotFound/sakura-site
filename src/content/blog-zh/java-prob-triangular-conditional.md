---
title: "三角分布实算：通过第一道门槛后还会走多远"
description: "用最短 2 天、最常见 5 天、最长 11 天估计交付周期，两道门槛为 4 → 8。过了第一关，再过高门槛的把握约有 19.565217%。分母得重新点名。"
pubDate: 2026-10-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

条件概率约为 **19.565217%**。

## 用 Java 计算
所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.TriangularDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new TriangularDistribution(2, 5, 11);
        double value = (1.0 - d.cumulativeProbability(8)) / (1.0 - d.cumulativeProbability(4));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.19565217
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · TriangularDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/TriangularDistribution.java)
- [三角分布实算：反推九成覆盖门槛](/zh/blog/java-prob-triangular-p90/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

若先丢掉未过 4 的记录，留下的是原样本的 85.1851852%。能超过 8 的占原样本 16.6666667%。所以图表里的 19.5652174% 要把分母标成“已过 4 的记录”。

## 思考

已知有 500 条三角分布样本超过 4，按这个模型估计，其中多少条还会超过 8？
