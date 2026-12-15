---
title: "几何分布实算：通过第一道门槛后还会走多远"
description: "单次成功率 0.25 时，第一次成功前累计的失败次数，两道门槛为 1 → 5。起跑线往前挪一道，越过下一关的条件概率约为 31.640625%。"
pubDate: 2026-04-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

条件概率约为 **31.640625%**。

## 用 Java 计算
所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GeometricDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GeometricDistribution(0.25);
        double value = (1.0 - d.cumulativeProbability(5)) / (1.0 - d.cumulativeProbability(1));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.31640625
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · GeometricDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GeometricDistribution.java)
- [几何分布实算：区间内有多少概率](/zh/blog/java-prob-geometric-band/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

若先丢掉未过 1 的记录，留下的是原样本的 56.25%。能超过 5 的占原样本 17.7978516%。所以图表里的 31.640625% 要把分母标成“已过 1 的记录”。

## 思考

已知有 500 条几何分布样本超过 1，按这个模型估计，其中多少条还会超过 5？
