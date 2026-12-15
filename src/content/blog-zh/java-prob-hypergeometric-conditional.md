---
title: "超几何分布实算：通过第一道门槛后还会走多远"
description: "从 30 件库存中不放回抽查 6 件，库存中有 8 件带标记，两道门槛为 0 → 3。只让已越过低门槛的样本投票，约 3.357334% 还能越过高门槛。"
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

若先丢掉未过 0 的记录，留下的是原样本的 87.4341291%。能超过 3 的占原样本 2.9354553%。所以图表里的 3.3573335% 要把分母标成“已过 0 的记录”。

## 思考

已知有 500 条超几何分布样本超过 0，按这个模型估计，其中多少条还会超过 3？
