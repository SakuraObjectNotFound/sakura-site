---
title: "威布尔分布实算：通过第一道门槛后还会走多远"
description: "形状参数 1.6、尺度 8 小时的器件寿命模型，两道门槛为 4 → 10。入围以后再算胜率，这道条件概率题约得 33.313705%。"
pubDate: 2026-11-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

条件概率约为 **33.313705%**。

## 用 Java 计算
所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.WeibullDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new WeibullDistribution(1.6, 8);
        double value = (1.0 - d.cumulativeProbability(10)) / (1.0 - d.cumulativeProbability(4));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.33313705
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · WeibullDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/WeibullDistribution.java)
- [威布尔分布实算：反推九成覆盖门槛](/zh/blog/java-prob-weibull-p90/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

若先丢掉未过 4 的记录，留下的是原样本的 71.9012183%。能超过 10 的占原样本 23.9529598%。所以图表里的 33.3137051% 要把分母标成“已过 4 的记录”。

## 思考

已知有 500 条威布尔分布样本超过 4，按这个模型估计，其中多少条还会超过 10？
