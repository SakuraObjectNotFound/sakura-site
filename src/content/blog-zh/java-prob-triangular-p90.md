---
title: "三角分布实算：反推九成覆盖门槛"
description: "用最短 2 天、最常见 5 天、最长 11 天估计交付周期。反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。"
pubDate: 2026-07-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

第 90 百分位数约为 **8.67620999**。

## 用 Java 计算
反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.TriangularDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new TriangularDistribution(2, 5, 11);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
8.67620999
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · TriangularDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/TriangularDistribution.java)
- [三角分布实算：超过门槛的概率](/zh/blog/java-prob-triangular-exceed/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

我把分位点 8.67621 代回累计函数核算，覆盖率约为 90%。上线时如果把这个门槛存成整数，还得用实际保存的值再算一遍。

## 思考

按 `TriangularDistribution(2, 5, 11)` 计算，门槛 8.67621 向下取整后还能覆盖 90% 吗？应该如何验证？
