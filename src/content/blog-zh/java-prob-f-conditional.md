---
title: "F 分布实算：通过第一道门槛后还会走多远"
description: "两个独立方差估计之比，分子与分母自由度为 5 和 12，两道门槛为 0.7 → 2。起跑线往前挪一道，越过下一关的条件概率约为 23.806799%。"
pubDate: 2026-07-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

条件概率约为 **23.806799%**。

## 用 Java 计算
所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.FDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new FDistribution(5, 12);
        double value = (1.0 - d.cumulativeProbability(2)) / (1.0 - d.cumulativeProbability(0.7));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.23806799
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · FDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/FDistribution.java)
- [F 分布实算：反推九成覆盖门槛](/zh/blog/java-prob-f-p90/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

若先丢掉未过 0.7 的记录，留下的是原样本的 63.3962094%。能超过 2 的占原样本 15.0926079%。所以图表里的 23.8067986% 要把分母标成“已过 0.7 的记录”。

## 思考

已知有 500 条F 分布样本超过 0.7，按这个模型估计，其中多少条还会超过 2？
