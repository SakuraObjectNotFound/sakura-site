---
title: "超几何分布实算：检查中位门槛的实际覆盖率"
description: "从 30 件库存中不放回抽查 6 件，库存中有 8 件带标记。中位数踩中的这一级，累计概率约为 82.540525%。台阶可不会为 50% 特意停一下。"
pubDate: 2026-07-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

中位数处的累计概率约为 **82.540525%**。

## 用 Java 计算
先求中位门槛，再把门槛送回累计函数。离散分布的台阶可以让实际覆盖率大于请求的 0.5。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.HypergeometricDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new HypergeometricDistribution(30, 8, 6);
        double value = d.cumulativeProbability(d.inverseCumulativeProbability(0.5));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.82540525
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · HypergeometricDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/HypergeometricDistribution.java)
- [超几何分布实算：计算中间一半的跨度](/zh/blog/java-prob-hypergeometric-iqr/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

我会把相邻的两行一起交给验收人员。门槛取 1 时只覆盖 48.045977%，取 2 时覆盖 82.5405246%。目标 50% 落在这一级台阶上，表里应该保留实际达到的覆盖率。

## 思考

按 `HypergeometricDistribution(30, 8, 6)` 计算，若门槛从 2 降到 1，每千次观测预计会多出多少条超限记录？
