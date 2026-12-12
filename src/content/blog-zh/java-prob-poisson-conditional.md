---
title: "泊松分布实算：通过第一道门槛后还会走多远"
description: "固定窗口内的消息条数，平均每窗 4 条。所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。"
pubDate: 2026-02-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

条件概率约为 **14.526113%**。

## 用 Java 计算
所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.PoissonDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new PoissonDistribution(4);
        double value = (1.0 - d.cumulativeProbability(6)) / (1.0 - d.cumulativeProbability(2));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.14526113
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · PoissonDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/PoissonDistribution.java)
- [泊松分布实算：超过门槛的概率](/zh/blog/java-prob-poisson-exceed/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

若先丢掉未过 2 的记录，留下的是原样本的 76.1896694%。能超过 6 的占原样本 11.0673978%。所以图表里的 14.5261135% 要把分母标成“已过 2 的记录”。

## 思考

已知有 500 条泊松分布样本超过 2，按这个模型估计，其中多少条还会超过 6？
