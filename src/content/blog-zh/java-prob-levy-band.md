---
title: "莱维分布实算：区间内有多少概率"
description: "起点 0、尺度 1 的单侧重尾等待模型，区间为 (0.7, 4]。下界在门外，上界有座位，这段区间分到约 38.507735% 的概率。"
pubDate: 2026-10-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

落在区间内的概率约为 **38.507735%**。

## 用 Java 计算
先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LevyDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LevyDistribution(0, 1);
        double value = d.cumulativeProbability(4) - d.cumulativeProbability(0.7);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.38507735
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · LevyDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LevyDistribution.java)
- [莱维分布实算：换算一千个窗口的超限次数期望](/zh/blog/java-prob-levy-overflow/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

我把 0.7 和 4 两处的累计概率分开记。走到 4 时已覆盖 61.7075077%，其中 23.1997724% 落在 0.7 或更低。两次累计相减，留下的才是这段区间。

## 思考

在连续的莱维分布模型中，把端点 0.7 包含进来会怎样？如果测量值先四舍五入，计数还会一样吗？
