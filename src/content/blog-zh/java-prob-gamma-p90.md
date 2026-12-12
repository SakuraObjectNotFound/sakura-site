---
title: "伽马分布实算：反推九成覆盖门槛"
description: "三个独立指数等待阶段，每阶段的平均时长是 2 秒。反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。"
pubDate: 2026-11-10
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
import org.apache.commons.math3.distribution.GammaDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GammaDistribution(3, 2);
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
- [2016 · Commons Math 3.6.1 · GammaDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GammaDistribution.java)
- [伽马分布实算：通过第一道门槛后还会走多远](/zh/blog/java-prob-gamma-conditional/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

我把分位点 10.6446407 代回累计函数核算，覆盖率约为 90%。上线时如果把这个门槛存成整数，还得用实际保存的值再算一遍。

和[自由度为 6 的卡方例子](/zh/blog/java-prob-chisquared-p90/)对照，两边的数字恰好相同。这里 Gamma 分布取形状参数 3、尺度参数 2，正好对应那个卡方分布。

## 思考

按 `GammaDistribution(3, 2)` 计算，门槛 10.6446407 向下取整后还能覆盖 90% 吗？应该如何验证？
