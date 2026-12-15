---
title: "二项分布实算：区间内有多少概率"
description: "12 次独立作业中，每次有 0.3 的概率需要人工复核，区间为 (2, 6]。这扇窗能接住多少概率？按左开右闭来算，约 70.858381%。"
pubDate: 2026-01-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

落在区间内的概率约为 **70.858381%**。

## 用 Java 计算
先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.BinomialDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new BinomialDistribution(12, 0.3);
        double value = d.cumulativeProbability(6) - d.cumulativeProbability(2);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.70858381
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · BinomialDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/BinomialDistribution.java)
- [二项分布实算：换算一千个窗口的超限次数期望](/zh/blog/java-prob-binomial-overflow/)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

我把 2 和 6 两处的累计概率分开记。走到 6 时已覆盖 96.1399157%，其中 25.2815348% 落在 2 或更低。两次累计相减，留下的才是这段区间。单算 2 这个取值还占 16.7790298%。

## 思考

若把 2 也计入 二项分布的这段区间，新的概率是多少？
