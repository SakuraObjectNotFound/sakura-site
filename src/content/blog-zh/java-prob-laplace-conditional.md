---
title: "拉普拉斯分布实算：通过第一道门槛后还会走多远"
description: "以零为中心、尺度为 2 像素的位置残差，两道门槛为 -2 → 3。过了第一关，再过高门槛的把握约有 13.671181%。分母得重新点名。"
pubDate: 2026-08-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

条件概率约为 **13.671181%**。

## 用 Java 计算
所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LaplaceDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LaplaceDistribution(0, 2);
        double value = (1.0 - d.cumulativeProbability(3)) / (1.0 - d.cumulativeProbability(-2));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.13671181
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · LaplaceDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LaplaceDistribution.java)
- [拉普拉斯分布实算：区间内有多少概率](/zh/blog/java-prob-laplace-band/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

若先丢掉未过 -2 的记录，留下的是原样本的 81.6060279%。能超过 3 的占原样本 11.156508%。所以图表里的 13.6711813% 要把分母标成“已过 -2 的记录”。

## 思考

已知有 500 条拉普拉斯分布样本超过 -2，按这个模型估计，其中多少条还会超过 3？
