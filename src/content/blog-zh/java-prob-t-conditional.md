---
title: "学生 t 分布实算：通过第一道门槛后还会走多远"
description: "七个自由度下标准化均值误差的参考分布。所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。"
pubDate: 2026-01-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

条件概率约为 **5.19099%**。

## 用 Java 计算
所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.TDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new TDistribution(7);
        double value = (1.0 - d.cumulativeProbability(2)) / (1.0 - d.cumulativeProbability(-1));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.05190990
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · TDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/TDistribution.java)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

若先丢掉未过 -1 的记录，留下的是原样本的 82.4691669%。能超过 2 的占原样本 4.2809664%。所以图表里的 5.1909903% 要把分母标成“已过 -1 的记录”。

## 思考

已知有 500 条学生 t 分布样本超过 -1，按这个模型估计，其中多少条还会超过 2？
