---
title: "对数正态分布实算：区间内有多少概率"
description: "压缩后对象的大小，取自然对数后的均值为 2，标准差为 0.5，区间为 (6, 10]。拿两次累计概率做减法，夹在这段区间里的约有 38.893803%。"
pubDate: 2026-03-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

落在区间内的概率约为 **38.893803%**。

## 用 Java 计算
先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LogNormalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LogNormalDistribution(2, 0.5);
        double value = d.cumulativeProbability(10) - d.cumulativeProbability(6);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.38893803
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · LogNormalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LogNormalDistribution.java)
- [对数正态分布实算：反推九成覆盖门槛](/zh/blog/java-prob-lognormal-p90/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

我把 6 和 10 两处的累计概率分开记。走到 10 时已覆盖 72.7467038%，其中 33.8529011% 落在 6 或更低。两次累计相减，留下的才是这段区间。

## 思考

在连续的对数正态分布模型中，把端点 6 包含进来会怎样？如果测量值先四舍五入，计数还会一样吗？
