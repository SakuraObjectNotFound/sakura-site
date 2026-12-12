---
title: "超几何分布实算：通过第一道门槛后还会走多远"
description: "从 30 件库存中不放回抽查 6 件，库存中有 8 件带标记。所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。"
pubDate: 2026-09-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

条件概率约为 **3.357334%**。

## 用 Java 计算
所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.HypergeometricDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new HypergeometricDistribution(30, 8, 6);
        double value = (1.0 - d.cumulativeProbability(3)) / (1.0 - d.cumulativeProbability(0));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.03357334
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · HypergeometricDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/HypergeometricDistribution.java)
- [超几何分布实算：超过门槛的概率](/zh/blog/java-prob-hypergeometric-exceed/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感
抽查会改变剩余总体。当抽样占比高时是否放回会明显影响区间概率。

## 思考
如果第一道门槛提高，分母变小时还需要收集多少样本？
