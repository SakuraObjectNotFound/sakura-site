---
title: "贝塔分布实算：区间内有多少概率"
description: "取值在 0 到 1 的转化率，形状参数分别为 2 和 5，区间为 (0.2, 0.5]。下界在门外，上界有座位，这段区间分到约 54.5985% 的概率。"
pubDate: 2026-10-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

落在区间内的概率约为 **54.5985%**。

## 用 Java 计算
先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.BetaDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new BetaDistribution(2, 5);
        double value = d.cumulativeProbability(0.5) - d.cumulativeProbability(0.2);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.54598500
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · BetaDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/BetaDistribution.java)
- [贝塔分布实算：通过第一道门槛后还会走多远](/zh/blog/java-prob-beta-conditional/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

我把 0.2 和 0.5 两处的累计概率分开记。走到 0.5 时已覆盖 89.0625%，其中 34.464% 落在 0.2 或更低。两次累计相减，留下的才是这段区间。

## 思考

在连续的贝塔分布模型中，把端点 0.2 包含进来会怎样？如果测量值先四舍五入，计数还会一样吗？
