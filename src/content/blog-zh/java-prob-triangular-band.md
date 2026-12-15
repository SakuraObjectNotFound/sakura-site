---
title: "三角分布实算：区间内有多少概率"
description: "用最短 2 天、最常见 5 天、最长 11 天估计交付周期，区间为 (4, 8]。拿两次累计概率做减法，夹在这段区间里的约有 68.518519%。"
pubDate: 2026-04-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

落在区间内的概率约为 **68.518519%**。

## 用 Java 计算
先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.TriangularDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new TriangularDistribution(2, 5, 11);
        double value = d.cumulativeProbability(8) - d.cumulativeProbability(4);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.68518519
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · TriangularDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/TriangularDistribution.java)
- [三角分布实算：计算中间一半的跨度](/zh/blog/java-prob-triangular-iqr/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

我把 4 和 8 两处的累计概率分开记。走到 8 时已覆盖 83.3333333%，其中 14.8148148% 落在 4 或更低。两次累计相减，留下的才是这段区间。

## 思考

在连续的三角分布模型中，把端点 4 包含进来会怎样？如果测量值先四舍五入，计数还会一样吗？
