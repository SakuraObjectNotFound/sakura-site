---
title: "齐普夫分布实算：反推九成覆盖门槛"
description: "30 个键按热度排名，指数为 1.3 的查找负载。反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。"
pubDate: 2026-08-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

第 90 百分位数约为 **15**。

## 用 Java 计算
反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ZipfDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ZipfDistribution(30, 1.3);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
15.00000000
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · ZipfDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ZipfDistribution.java)
- [齐普夫分布实算：通过第一道门槛后还会走多远](/zh/blog/java-prob-zipf-conditional/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

我会把相邻的两行一起交给验收人员。门槛取 14 时只覆盖 89.0839498%，取 15 时覆盖 90.1651542%。目标 90% 落在这一级台阶上，表里应该保留实际达到的覆盖率。

## 思考

按 `ZipfDistribution(30, 1.3)` 计算，若门槛从 15 降到 14，每千次观测预计会多出多少条超限记录？
