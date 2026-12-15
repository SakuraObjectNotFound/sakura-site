---
title: "逻辑斯蒂分布实算：区间内有多少概率"
description: "中位数为 5、尺度为 1.5 的连续阈值模型，区间为 (4, 7]。拿两次累计概率做减法，夹在这段区间里的约有 45.214784%。"
pubDate: 2026-05-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

落在区间内的概率约为 **45.214784%**。

## 用 Java 计算
先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LogisticDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LogisticDistribution(5, 1.5);
        double value = d.cumulativeProbability(7) - d.cumulativeProbability(4);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.45214784
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · LogisticDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LogisticDistribution.java)
- [逻辑斯蒂分布实算：通过第一道门槛后还会走多远](/zh/blog/java-prob-logistic-conditional/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

我把 4 和 7 两处的累计概率分开记。走到 7 时已覆盖 79.1391473%，其中 33.9243631% 落在 4 或更低。两次累计相减，留下的才是这段区间。

## 思考

在连续的逻辑斯蒂分布模型中，把端点 4 包含进来会怎样？如果测量值先四舍五入，计数还会一样吗？
