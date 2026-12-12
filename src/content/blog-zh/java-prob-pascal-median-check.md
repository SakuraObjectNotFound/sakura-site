---
title: "帕斯卡分布实算：检查中位门槛的实际覆盖率"
description: "每次成功率为 0.4，直到收集到三次成功前出现的失败次数。先求中位门槛，再把门槛送回累计函数。离散分布的台阶可以让实际覆盖率大于请求的 0.5。"
pubDate: 2026-02-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

中位数处的累计概率约为 **58.0096%**。

## 用 Java 计算
先求中位门槛，再把门槛送回累计函数。离散分布的台阶可以让实际覆盖率大于请求的 0.5。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.PascalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new PascalDistribution(3, 0.4);
        double value = d.cumulativeProbability(d.inverseCumulativeProbability(0.5));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.58009600
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · PascalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/PascalDistribution.java)
- [帕斯卡分布实算：计算中间一半的跨度](/zh/blog/java-prob-pascal-iqr/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

我会把相邻的两行一起交给验收人员。门槛取 3 时只覆盖 45.568%，取 4 时覆盖 58.0096%。目标 50% 落在这一级台阶上，表里应该保留实际达到的覆盖率。

## 思考

按 `PascalDistribution(3, 0.4)` 计算，若门槛从 4 降到 3，每千次观测预计会多出多少条超限记录？
