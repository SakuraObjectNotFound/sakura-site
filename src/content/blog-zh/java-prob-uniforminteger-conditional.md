---
title: "离散均匀分布实算：通过第一道门槛后还会走多远"
description: "调度器在整数槽位 2 到 8 之间等概率分配。所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。"
pubDate: 2026-09-24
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
import org.apache.commons.math3.distribution.UniformIntegerDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new UniformIntegerDistribution(2, 8);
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
- [2016 · Commons Math 3.6.1 · UniformIntegerDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/UniformIntegerDistribution.java)
- [离散均匀分布实算：超过门槛的概率](/zh/blog/java-prob-uniforminteger-exceed/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

若先丢掉未过 3 的记录，留下的是原样本的 71.4285714%。能超过 6 的占原样本 28.5714286%。所以图表里的 40% 要把分母标成“已过 3 的记录”。

## 思考

已知有 500 条离散均匀分布样本超过 3，按这个模型估计，其中多少条还会超过 6？
