---
title: "逻辑斯蒂分布实算：区间内有多少概率"
description: "中位数为 5、尺度为 1.5 的连续阈值模型。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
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
尺度变大时阈值更分散；以一个阈值点的命中率推断整段曲线会漏掉这一点。

## 思考
如果报表把下端点也收入，离散计数的测试需要怎样改？
