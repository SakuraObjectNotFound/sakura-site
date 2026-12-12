---
title: "几何分布实算：检查中位门槛的实际覆盖率"
description: "单次成功率 0.25 时，第一次成功前累计的失败次数。先求中位门槛，再把门槛送回累计函数。离散分布的台阶可以让实际覆盖率大于请求的 0.5。"
pubDate: 2026-08-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

中位数处的累计概率约为 **57.8125%**。

## 用 Java 计算
先求中位门槛，再把门槛送回累计函数。离散分布的台阶可以让实际覆盖率大于请求的 0.5。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GeometricDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GeometricDistribution(0.25);
        double value = d.cumulativeProbability(d.inverseCumulativeProbability(0.5));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.57812500
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · GeometricDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GeometricDistribution.java)
- [几何分布实算：反推九成覆盖门槛](/zh/blog/java-prob-geometric-p90/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

我会把相邻的两行一起交给验收人员。门槛取 1 时只覆盖 43.75%，取 2 时覆盖 57.8125%。目标 50% 落在这一级台阶上，表里应该保留实际达到的覆盖率。

## 思考

按 `GeometricDistribution(0.25)` 计算，若门槛从 2 降到 1，每千次观测预计会多出多少条超限记录？
