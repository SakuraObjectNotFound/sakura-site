---
title: "伽马分布实算：超过门槛的概率"
description: "三个独立指数等待阶段，每阶段的平均时长是 2 秒。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
pubDate: 2026-12-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

超过阈值的概率约为 **42.319008%**。

## 用 Java 计算
上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GammaDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GammaDistribution(3, 2);
        double value = 1.0 - d.cumulativeProbability(6);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.42319008
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · GammaDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GammaDistribution.java)
- [伽马分布实算：反推九成覆盖门槛](/zh/blog/java-prob-gamma-p90/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

把阈值 6 画在累计概率图上，曲线上读到的是 57.6809919%。我会在图的右侧另标 42.3190081%，让看告警的人一眼看清统计的是哪一边。

和[自由度为 6 的卡方例子](/zh/blog/java-prob-chisquared-exceed/)对照，两边的数字恰好相同。这里 Gamma 分布取形状参数 3、尺度参数 2，正好对应那个卡方分布。

## 思考

用 `GammaDistribution(3, 2)` 估算，样本量从 100 增至 1,000，超过 6 的预期条数和所占比例各会怎样变化？
