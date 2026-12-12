---
title: "超几何分布实算：超过门槛的概率"
description: "从 30 件库存中不放回抽查 6 件，库存中有 8 件带标记。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
pubDate: 2026-08-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

超过阈值的概率约为 **17.459475%**。

## 用 Java 计算
上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.HypergeometricDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new HypergeometricDistribution(30, 8, 6);
        double value = 1.0 - d.cumulativeProbability(2);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.17459475
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · HypergeometricDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/HypergeometricDistribution.java)
- [超几何分布实算：区间内有多少概率](/zh/blog/java-prob-hypergeometric-band/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

把阈值 2 画在累计概率图上，曲线上读到的是 82.5405246%。我会在图的右侧另标 17.4594754%，让看告警的人一眼看清统计的是哪一边。

## 思考

用 `HypergeometricDistribution(30, 8, 6)` 估算，样本量从 100 增至 1,000，超过 2 的预期条数和所占比例各会怎样变化？
