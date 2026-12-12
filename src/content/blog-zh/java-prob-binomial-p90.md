---
title: "二项分布实算：反推九成覆盖门槛"
description: "12 次独立作业中，每次有 0.3 的概率需要人工复核。反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。"
pubDate: 2026-10-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

第 90 百分位数约为 **6**。

## 用 Java 计算
反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.BinomialDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new BinomialDistribution(12, 0.3);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
6.00000000
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · BinomialDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/BinomialDistribution.java)
- [二项分布实算：超过门槛的概率](/zh/blog/java-prob-binomial-exceed/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

我会把相邻的两行一起交给验收人员。门槛取 5 时只覆盖 88.2151261%，取 6 时覆盖 96.1399157%。目标 90% 落在这一级台阶上，表里应该保留实际达到的覆盖率。

## 思考

按 `BinomialDistribution(12, 0.3)` 计算，若门槛从 6 降到 5，每千次观测预计会多出多少条超限记录？
