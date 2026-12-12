---
title: "帕斯卡分布实算：反推九成覆盖门槛"
description: "每次成功率为 0.4，直到收集到三次成功前出现的失败次数。反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。"
pubDate: 2026-06-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

第 90 百分位数约为 **9**。

## 用 Java 计算
反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.PascalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new PascalDistribution(3, 0.4);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
9.00000000
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · PascalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/PascalDistribution.java)
- [帕斯卡分布实算：超过门槛的概率](/zh/blog/java-prob-pascal-exceed/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

我会把相邻的两行一起交给验收人员。门槛取 8 时只覆盖 88.1083187%，取 9 时覆盖 91.6556677%。目标 90% 落在这一级台阶上，表里应该保留实际达到的覆盖率。

## 思考

按 `PascalDistribution(3, 0.4)` 计算，若门槛从 9 降到 8，每千次观测预计会多出多少条超限记录？
