---
title: "拉普拉斯分布实算：区间内有多少概率"
description: "以零为中心、尺度为 2 像素的位置残差，区间为 (-2, 3]。一段左开右闭的围栏，圈住的概率约为 70.44952%。"
pubDate: 2026-06-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

落在区间内的概率约为 **70.44952%**。

## 用 Java 计算
先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LaplaceDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LaplaceDistribution(0, 2);
        double value = d.cumulativeProbability(3) - d.cumulativeProbability(-2);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.70449520
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · LaplaceDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LaplaceDistribution.java)
- [拉普拉斯分布实算：反推九成覆盖门槛](/zh/blog/java-prob-laplace-p90/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

我把 -2 和 3 两处的累计概率分开记。走到 3 时已覆盖 88.843492%，其中 18.3939721% 落在 -2 或更低。两次累计相减，留下的才是这段区间。

## 思考

在连续的拉普拉斯分布模型中，把端点 -2 包含进来会怎样？如果测量值先四舍五入，计数还会一样吗？
