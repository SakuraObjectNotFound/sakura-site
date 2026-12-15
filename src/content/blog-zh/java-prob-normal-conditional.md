---
title: "正态分布实算：通过第一道门槛后还会走多远"
description: "正常负载时一次批处理耗时，均值 12 毫秒，标准差 2 毫秒，两道门槛为 11 → 14。过了第一关，再过高门槛的把握约有 22.944883%。分母得重新点名。"
pubDate: 2026-12-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

条件概率约为 **22.944883%**。

## 用 Java 计算
所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.NormalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new NormalDistribution(12, 2);
        double value = (1.0 - d.cumulativeProbability(14)) / (1.0 - d.cumulativeProbability(11));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.22944883
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · NormalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/NormalDistribution.java)
- [正态分布实算：超过门槛的概率](/zh/blog/java-prob-normal-exceed/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

若先丢掉未过 11 的记录，留下的是原样本的 69.1462461%。能超过 14 的占原样本 15.8655254%。所以图表里的 22.9448832% 要把分母标成“已过 11 的记录”。

## 思考

已知有 500 条正态分布样本超过 11，按这个模型估计，其中多少条还会超过 14？
