---
title: "卡方分布实算：通过第一道门槛后还会走多远"
description: "六个独立标准正态残差的平方和。所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。"
pubDate: 2026-07-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

条件概率约为 **21.459943%**。

## 用 Java 计算
所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ChiSquaredDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ChiSquaredDistribution(6);
        double value = (1.0 - d.cumulativeProbability(9)) / (1.0 - d.cumulativeProbability(3));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.21459943
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · ChiSquaredDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ChiSquaredDistribution.java)
- [卡方分布实算：区间内有多少概率](/zh/blog/java-prob-chisquared-band/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

若先丢掉未过 3 的记录，留下的是原样本的 80.8846831%。能超过 9 的占原样本 17.3578071%。所以图表里的 21.4599433% 要把分母标成“已过 3 的记录”。

## 思考

已知有 500 条卡方分布样本超过 3，按这个模型估计，其中多少条还会超过 9？
