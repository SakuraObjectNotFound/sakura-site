---
title: "泊松分布实算：反推九成覆盖门槛"
description: "固定窗口内的消息条数，平均每窗 4 条。反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。"
pubDate: 2026-05-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

第 90 百分位数约为 **7**。

## 用 Java 计算
反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.PoissonDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new PoissonDistribution(4);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
7.00000000
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · PoissonDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/PoissonDistribution.java)
- [泊松分布实算：区间内有多少概率](/zh/blog/java-prob-poisson-band/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

我会把相邻的两行一起交给验收人员。门槛取 6 时只覆盖 88.9326022%，取 7 时覆盖 94.8866384%。目标 90% 落在这一级台阶上，表里应该保留实际达到的覆盖率。

## 思考

按 `PoissonDistribution(4)` 计算，若门槛从 7 降到 6，每千次观测预计会多出多少条超限记录？
