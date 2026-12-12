---
title: "二项分布实算：超过门槛的概率"
description: "12 次独立作业中，每次有 0.3 的概率需要人工复核。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
pubDate: 2026-08-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

超过阈值的概率约为 **27.634453%**。

## 用 Java 计算
上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.BinomialDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new BinomialDistribution(12, 0.3);
        double value = 1.0 - d.cumulativeProbability(4);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.27634453
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · BinomialDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/BinomialDistribution.java)
- [二项分布实算：检查中位门槛的实际覆盖率](/zh/blog/java-prob-binomial-median-check/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

把阈值 4 画在累计概率图上，曲线上读到的是 72.365547%。我会在图的右侧另标 27.634453%，让看告警的人一眼看清统计的是哪一边。

## 思考

用 `BinomialDistribution(12, 0.3)` 估算，样本量从 100 增至 1,000，超过 4 的预期条数和所占比例各会怎样变化？
