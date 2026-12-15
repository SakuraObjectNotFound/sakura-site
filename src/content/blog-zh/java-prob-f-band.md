---
title: "F 分布实算：区间内有多少概率"
description: "两个独立方差估计之比，分子与分母自由度为 5 和 12，区间为 (0.7, 2]。拿两次累计概率做减法，夹在这段区间里的约有 48.303601%。"
pubDate: 2026-02-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

落在区间内的概率约为 **48.303601%**。

## 用 Java 计算
先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.FDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new FDistribution(5, 12);
        double value = d.cumulativeProbability(2) - d.cumulativeProbability(0.7);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.48303601
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · FDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/FDistribution.java)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

我把 0.7 和 2 两处的累计概率分开记。走到 2 时已覆盖 84.9073921%，其中 36.6037906% 落在 0.7 或更低。两次累计相减，留下的才是这段区间。

## 思考

在连续的F 分布模型中，把端点 0.7 包含进来会怎样？如果测量值先四舍五入，计数还会一样吗？
