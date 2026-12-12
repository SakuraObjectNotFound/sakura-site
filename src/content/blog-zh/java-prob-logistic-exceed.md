---
title: "逻辑斯蒂分布实算：超过门槛的概率"
description: "中位数为 5、尺度为 1.5 的连续阈值模型。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
pubDate: 2026-05-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

超过阈值的概率约为 **33.924363%**。

## 用 Java 计算
上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LogisticDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LogisticDistribution(5, 1.5);
        double value = 1.0 - d.cumulativeProbability(6);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.33924363
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · LogisticDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LogisticDistribution.java)
- [逻辑斯蒂分布实算：区间内有多少概率](/zh/blog/java-prob-logistic-band/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

把阈值 6 画在累计概率图上，曲线上读到的是 66.0756369%。我会在图的右侧另标 33.9243631%，让看告警的人一眼看清统计的是哪一边。

## 思考

用 `LogisticDistribution(5, 1.5)` 估算，样本量从 100 增至 1,000，超过 6 的预期条数和所占比例各会怎样变化？
