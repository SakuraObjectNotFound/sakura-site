---
title: "莱维分布实算：计算中间一半的跨度"
description: "起点 0、尺度 1 的单侧重尾等待模型。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
pubDate: 2026-04-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

四分位距约为 **9.09351989**。

## 用 Java 计算
分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LevyDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LevyDistribution(0, 1);
        double value = d.inverseCumulativeProbability(0.75) - d.inverseCumulativeProbability(0.25);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
9.09351989
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · LevyDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LevyDistribution.java)
- [莱维分布实算：反推九成覆盖门槛](/zh/blog/java-prob-levy-p90/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

把中位数 2.1981093 标在 0.7556844 和 9.8492043 之间。左半段宽 1.4424249，右半段宽 7.651095。只报一个跨度，读者很难看出中间这批数据往哪边挤。

## 思考

若把 `LevyDistribution(0, 1)` 产生的每个观测值都乘二再加一，两个四分位点和跨度分别会变成多少？
