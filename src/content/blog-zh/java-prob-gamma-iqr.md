---
title: "伽马分布实算：计算中间一半的跨度"
description: "三个独立指数等待阶段，每阶段的平均时长是 2 秒。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
pubDate: 2026-07-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

四分位距约为 **4.38620528**。

## 用 Java 计算
分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GammaDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GammaDistribution(3, 2);
        double value = d.inverseCumulativeProbability(0.75) - d.inverseCumulativeProbability(0.25);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
4.38620528
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · GammaDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GammaDistribution.java)
- [伽马分布实算：换算一千个窗口的超限次数期望](/zh/blog/java-prob-gamma-overflow/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

把中位数 5.3481206 标在 3.4545988 和 7.8408041 之间。左半段宽 1.8935218，右半段宽 2.4926835。只报一个跨度，读者很难看出中间这批数据往哪边挤。

和[自由度为 6 的卡方例子](/zh/blog/java-prob-chisquared-iqr/)对照，两边的数字恰好相同。这里 Gamma 分布取形状参数 3、尺度参数 2，正好对应那个卡方分布。

## 思考

若把 `GammaDistribution(3, 2)` 产生的每个观测值都乘二再加一，两个四分位点和跨度分别会变成多少？
