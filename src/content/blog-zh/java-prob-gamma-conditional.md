---
title: "伽马分布实算：通过第一道门槛后还会走多远"
description: "三个独立指数等待阶段，每阶段的平均时长是 2 秒，两道门槛为 4 → 8。只让已越过低门槛的样本投票，约 35.187174% 还能越过高门槛。"
pubDate: 2026-11-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

条件概率约为 **35.187174%**。

## 用 Java 计算
所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GammaDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GammaDistribution(3, 2);
        double value = (1.0 - d.cumulativeProbability(8)) / (1.0 - d.cumulativeProbability(4));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.35187174
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · GammaDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GammaDistribution.java)
- [伽马分布实算：计算中间一半的跨度](/zh/blog/java-prob-gamma-iqr/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

若先丢掉未过 4 的记录，留下的是原样本的 67.6676416%。能超过 8 的占原样本 23.8103306%。所以图表里的 35.1871736% 要把分母标成“已过 4 的记录”。

## 思考

已知有 500 条伽马分布样本超过 4，按这个模型估计，其中多少条还会超过 8？
