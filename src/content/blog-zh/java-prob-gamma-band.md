---
title: "伽马分布实算：区间内有多少概率"
description: "三个独立指数等待阶段，每阶段的平均时长是 2 秒，区间为 (4, 8]。下界在门外，上界有座位，这段区间分到约 43.857311% 的概率。"
pubDate: 2026-05-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

落在区间内的概率约为 **43.857311%**。

## 用 Java 计算
先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GammaDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GammaDistribution(3, 2);
        double value = d.cumulativeProbability(8) - d.cumulativeProbability(4);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.43857311
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · GammaDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GammaDistribution.java)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

我把 4 和 8 两处的累计概率分开记。走到 8 时已覆盖 76.1896694%，其中 32.3323584% 落在 4 或更低。两次累计相减，留下的才是这段区间。

## 思考

在连续的伽马分布模型中，把端点 4 包含进来会怎样？如果测量值先四舍五入，计数还会一样吗？
