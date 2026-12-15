---
title: "对数正态分布实算：通过第一道门槛后还会走多远"
description: "压缩后对象的大小，取自然对数后的均值为 2，标准差为 0.5，两道门槛为 6 → 10。起跑线往前挪一道，越过下一关的条件概率约为 41.201045%。"
pubDate: 2026-10-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

条件概率约为 **41.201045%**。

## 用 Java 计算
所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LogNormalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LogNormalDistribution(2, 0.5);
        double value = (1.0 - d.cumulativeProbability(10)) / (1.0 - d.cumulativeProbability(6));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.41201045
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · LogNormalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LogNormalDistribution.java)
- [对数正态分布实算：换算一千个窗口的超限次数期望](/zh/blog/java-prob-lognormal-overflow/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

若先丢掉未过 6 的记录，留下的是原样本的 66.1470989%。能超过 10 的占原样本 27.2532962%。所以图表里的 41.2010453% 要把分母标成“已过 6 的记录”。

## 思考

已知有 500 条对数正态分布样本超过 6，按这个模型估计，其中多少条还会超过 10？
