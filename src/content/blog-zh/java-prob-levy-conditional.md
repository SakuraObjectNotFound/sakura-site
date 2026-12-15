---
title: "莱维分布实算：通过第一道门槛后还会走多远"
description: "起点 0、尺度 1 的单侧重尾等待模型，两道门槛为 0.7 → 4。起跑线往前挪一道，越过下一关的条件概率约为 49.859868%。"
pubDate: 2026-12-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

条件概率约为 **49.859868%**。

## 用 Java 计算
所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LevyDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LevyDistribution(0, 1);
        double value = (1.0 - d.cumulativeProbability(4)) / (1.0 - d.cumulativeProbability(0.7));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.49859868
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · LevyDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LevyDistribution.java)
- [莱维分布实算：区间内有多少概率](/zh/blog/java-prob-levy-band/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

若先丢掉未过 0.7 的记录，留下的是原样本的 76.8002276%。能超过 4 的占原样本 38.2924923%。所以图表里的 49.8598682% 要把分母标成“已过 0.7 的记录”。

## 思考

已知有 500 条莱维分布样本超过 0.7，按这个模型估计，其中多少条还会超过 4？
