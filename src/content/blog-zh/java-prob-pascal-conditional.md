---
title: "帕斯卡分布实算：通过第一道门槛后还会走多远"
description: "每次成功率为 0.4，直到收集到三次成功前出现的失败次数。所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。"
pubDate: 2026-12-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

条件概率约为 **24.509165%**。

## 用 Java 计算
所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.PascalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new PascalDistribution(3, 0.4);
        double value = (1.0 - d.cumulativeProbability(7)) / (1.0 - d.cumulativeProbability(2));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.24509165
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · PascalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/PascalDistribution.java)
- [帕斯卡分布实算：区间内有多少概率](/zh/blog/java-prob-pascal-band/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

若先丢掉未过 2 的记录，留下的是原样本的 68.256%。能超过 7 的占原样本 16.7289754%。所以图表里的 24.5091646% 要把分母标成“已过 2 的记录”。

## 思考

已知有 500 条帕斯卡分布样本超过 2，按这个模型估计，其中多少条还会超过 7？
