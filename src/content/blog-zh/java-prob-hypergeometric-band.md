---
title: "超几何分布实算：区间内有多少概率"
description: "从 30 件库存中不放回抽查 6 件，库存中有 8 件带标记，区间为 (0, 3]。这扇窗能接住多少概率？按左开右闭来算，约 84.498674%。"
pubDate: 2026-08-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

落在区间内的概率约为 **84.498674%**。

## 用 Java 计算
先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.HypergeometricDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new HypergeometricDistribution(30, 8, 6);
        double value = d.cumulativeProbability(3) - d.cumulativeProbability(0);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.84498674
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · HypergeometricDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/HypergeometricDistribution.java)
- [超几何分布实算：反推九成覆盖门槛](/zh/blog/java-prob-hypergeometric-p90/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

我把 0 和 3 两处的累计概率分开记。走到 3 时已覆盖 97.0645447%，其中 12.5658709% 落在 0 或更低。两次累计相减，留下的才是这段区间。单算 0 这个取值还占 12.5658709%。

## 思考

若把 0 也计入 超几何分布的这段区间，新的概率是多少？
