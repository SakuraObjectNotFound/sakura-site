---
title: "贝塔分布实算：超过门槛的概率"
description: "取值在 0 到 1 的转化率，形状参数分别为 2 和 5。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
pubDate: 2026-12-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

超过阈值的概率约为 **42.0175%**。

## 用 Java 计算
上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.BetaDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new BetaDistribution(2, 5);
        double value = 1.0 - d.cumulativeProbability(0.3);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.42017500
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · BetaDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/BetaDistribution.java)
- [贝塔分布实算：计算中间一半的跨度](/zh/blog/java-prob-beta-iqr/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

把阈值 0.3 画在累计概率图上，曲线上读到的是 57.9825%。我会在图的右侧另标 42.0175%，让看告警的人一眼看清统计的是哪一边。

## 思考

用 `BetaDistribution(2, 5)` 估算，样本量从 100 增至 1,000，超过 0.3 的预期条数和所占比例各会怎样变化？
