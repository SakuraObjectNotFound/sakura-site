---
title: "逻辑斯蒂分布实算：通过第一道门槛后还会走多远"
description: "中位数为 5、尺度为 1.5 的连续阈值模型。所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。"
pubDate: 2026-02-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

条件概率约为 **31.571172%**。

## 用 Java 计算
所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LogisticDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LogisticDistribution(5, 1.5);
        double value = (1.0 - d.cumulativeProbability(7)) / (1.0 - d.cumulativeProbability(4));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.31571172
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · LogisticDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LogisticDistribution.java)
- [逻辑斯蒂分布实算：计算中间一半的跨度](/zh/blog/java-prob-logistic-iqr/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感
尺度变大时阈值更分散；以一个阈值点的命中率推断整段曲线会漏掉这一点。

## 思考
如果第一道门槛提高，分母变小时还需要收集多少样本？
