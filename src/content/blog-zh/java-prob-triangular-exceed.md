---
title: "三角分布实算：超过门槛的概率"
description: "用最短 2 天、最常见 5 天、最长 11 天估计交付周期。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
pubDate: 2026-06-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

超过阈值的概率约为 **46.296296%**。

## 用 Java 计算
上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.TriangularDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new TriangularDistribution(2, 5, 11);
        double value = 1.0 - d.cumulativeProbability(6);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.46296296
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · TriangularDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/TriangularDistribution.java)
- [三角分布实算：区间内有多少概率](/zh/blog/java-prob-triangular-band/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

把阈值 6 画在累计概率图上，曲线上读到的是 53.7037037%。我会在图的右侧另标 46.2962963%，让看告警的人一眼看清统计的是哪一边。

## 思考

用 `TriangularDistribution(2, 5, 11)` 估算，样本量从 100 增至 1,000，超过 6 的预期条数和所占比例各会怎样变化？
