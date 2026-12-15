---
title: "中上分布实算：通过第一道门槛后还会走多远"
description: "形状 2、展布参数 3 的非负幅度，两道门槛为 1 → 2。过了第一关，再过高门槛的把握约有 29.773762%。分母得重新点名。"
pubDate: 2026-11-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

条件概率约为 **29.773762%**。

## 用 Java 计算
所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.NakagamiDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new NakagamiDistribution(2, 3);
        double value = (1.0 - d.cumulativeProbability(2)) / (1.0 - d.cumulativeProbability(1));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.29773762
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · NakagamiDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/NakagamiDistribution.java)
- [中上分布实算：区间内有多少概率](/zh/blog/java-prob-nakagami-band/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

若先丢掉未过 1 的记录，留下的是原样本的 85.5695198%。能超过 2 的占原样本 25.4772654%。所以图表里的 29.7737623% 要把分母标成“已过 1 的记录”。

## 思考

已知有 500 条中上分布样本超过 1，按这个模型估计，其中多少条还会超过 2？
