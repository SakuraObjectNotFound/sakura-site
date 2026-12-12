---
title: "连续均匀分布实算：通过第一道门槛后还会走多远"
description: "在 2 到 8 秒之间均匀撒开的重试抖动。所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。"
pubDate: 2026-02-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

条件概率约为 **40%**。

## 用 Java 计算
所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.UniformRealDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new UniformRealDistribution(2, 8);
        double value = (1.0 - d.cumulativeProbability(6)) / (1.0 - d.cumulativeProbability(3));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.40000000
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · UniformRealDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/UniformRealDistribution.java)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

若先丢掉未过 3 的记录，留下的是原样本的 83.3333333%。能超过 6 的占原样本 33.3333333%。所以图表里的 40% 要把分母标成“已过 3 的记录”。

## 思考

已知有 500 条连续均匀分布样本超过 3，按这个模型估计，其中多少条还会超过 6？
