---
title: "齐普夫分布实算：检查中位门槛的实际覆盖率"
description: "30 个键按热度排名，指数为 1.3 的查找负载。先求中位门槛，再把门槛送回累计函数。离散分布的台阶可以让实际覆盖率大于请求的 0.5。"
pubDate: 2026-05-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

中位数处的累计概率约为 **51.3867%**。

## 用 Java 计算
先求中位门槛，再把门槛送回累计函数。离散分布的台阶可以让实际覆盖率大于请求的 0.5。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ZipfDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ZipfDistribution(30, 1.3);
        double value = d.cumulativeProbability(d.inverseCumulativeProbability(0.5));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.51386700
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · ZipfDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ZipfDistribution.java)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

我会把相邻的两行一起交给验收人员。门槛取 1 时只覆盖 36.5448704%，取 2 时覆盖 51.3866997%。目标 50% 落在这一级台阶上，表里应该保留实际达到的覆盖率。

## 思考

按 `ZipfDistribution(30, 1.3)` 计算，若门槛从 2 降到 1，每千次观测预计会多出多少条超限记录？
