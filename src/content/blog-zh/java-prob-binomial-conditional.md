---
title: "二项分布实算：通过第一道门槛后还会走多远"
description: "12 次独立作业中，每次有 0.3 的概率需要人工复核。所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。"
pubDate: 2026-03-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

条件概率约为 **5.166172%**。

## 用 Java 计算
所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.BinomialDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new BinomialDistribution(12, 0.3);
        double value = (1.0 - d.cumulativeProbability(6)) / (1.0 - d.cumulativeProbability(2));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.05166172
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · BinomialDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/BinomialDistribution.java)
- [二项分布实算：区间内有多少概率](/zh/blog/java-prob-binomial-band/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

若先丢掉未过 2 的记录，留下的是原样本的 74.7184652%。能超过 6 的占原样本 3.8600843%。所以图表里的 5.1661718% 要把分母标成“已过 2 的记录”。

## 思考

已知有 500 条二项分布样本超过 2，按这个模型估计，其中多少条还会超过 6？
