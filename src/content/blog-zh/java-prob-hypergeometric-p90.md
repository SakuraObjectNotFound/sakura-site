---
title: "超几何分布实算：反推九成覆盖门槛"
description: "从 30 件库存中不放回抽查 6 件，库存中有 8 件带标记。反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。"
pubDate: 2026-07-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

第 90 百分位数约为 **3**。

## 用 Java 计算
反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.HypergeometricDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new HypergeometricDistribution(30, 8, 6);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
3.00000000
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · HypergeometricDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/HypergeometricDistribution.java)
- [超几何分布实算：检查中位门槛的实际覆盖率](/zh/blog/java-prob-hypergeometric-median-check/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

我会把相邻的两行一起交给验收人员。门槛取 2 时只覆盖 82.5405246%，取 3 时覆盖 97.0645447%。目标 90% 落在这一级台阶上，表里应该保留实际达到的覆盖率。

## 思考

按 `HypergeometricDistribution(30, 8, 6)` 计算，若门槛从 3 降到 2，每千次观测预计会多出多少条超限记录？
