---
title: "卡方分布实算：反推九成覆盖门槛"
description: "六个独立标准正态残差的平方和。反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。"
pubDate: 2026-12-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

第 90 百分位数约为 **10.64464068**。

## 用 Java 计算
反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ChiSquaredDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ChiSquaredDistribution(6);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
10.64464068
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · ChiSquaredDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ChiSquaredDistribution.java)
- [卡方分布实算：计算中间一半的跨度](/zh/blog/java-prob-chisquared-iqr/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感
相关残差会破坏这组六个自由度的解释，检查采样来源和标准化方式。

## 思考
业务想把覆盖率从 90% 调到 95%，会怎样改变门槛和剩余工作量？
