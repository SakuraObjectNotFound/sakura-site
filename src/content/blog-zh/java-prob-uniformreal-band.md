---
title: "连续均匀分布实算：区间内有多少概率"
description: "在 2 到 8 秒之间均匀撒开的重试抖动，区间为 (3, 6]。这扇窗能接住多少概率？按左开右闭来算，约 50%。"
pubDate: 2026-12-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

落在区间内的概率约为 **50%**。

## 用 Java 计算
先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.UniformRealDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new UniformRealDistribution(2, 8);
        double value = d.cumulativeProbability(6) - d.cumulativeProbability(3);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.50000000
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · UniformRealDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/UniformRealDistribution.java)
- [连续均匀分布实算：反推九成覆盖门槛](/zh/blog/java-prob-uniformreal-p90/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

我把 3 和 6 两处的累计概率分开记。走到 6 时已覆盖 66.6666667%，其中 16.6666667% 落在 3 或更低。两次累计相减，留下的才是这段区间。

## 思考

在连续的连续均匀分布模型中，把端点 3 包含进来会怎样？如果测量值先四舍五入，计数还会一样吗？
