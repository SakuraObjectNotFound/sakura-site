---
title: "F 分布实算：超过门槛的概率"
description: "两个独立方差估计之比，分子与分母自由度为 5 和 12。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
pubDate: 2026-04-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

超过阈值的概率约为 **32.696711%**。

## 用 Java 计算
上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.FDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new FDistribution(5, 12);
        double value = 1.0 - d.cumulativeProbability(1.3);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.32696711
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · FDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/FDistribution.java)
- [F 分布实算：计算中间一半的跨度](/zh/blog/java-prob-f-iqr/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

把阈值 1.3 画在累计概率图上，曲线上读到的是 67.3032893%。我会在图的右侧另标 32.6967107%，让看告警的人一眼看清统计的是哪一边。

## 思考

用 `FDistribution(5, 12)` 估算，样本量从 100 增至 1,000，超过 1.3 的预期条数和所占比例各会怎样变化？
