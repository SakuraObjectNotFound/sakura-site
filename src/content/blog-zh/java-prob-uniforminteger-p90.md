---
title: "离散均匀分布实算：反推九成覆盖门槛"
description: "调度器在整数槽位 2 到 8 之间等概率分配。反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。"
pubDate: 2026-01-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

第 90 百分位数约为 **8**。

## 用 Java 计算
反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.UniformIntegerDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new UniformIntegerDistribution(2, 8);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
8.00000000
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · UniformIntegerDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/UniformIntegerDistribution.java)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

我会把相邻的两行一起交给验收人员。门槛取 7 时只覆盖 85.7142857%，取 8 时覆盖 100%。目标 90% 落在这一级台阶上，表里应该保留实际达到的覆盖率。

## 思考

按 `UniformIntegerDistribution(2, 8)` 计算，若门槛从 8 降到 7，每千次观测预计会多出多少条超限记录？
