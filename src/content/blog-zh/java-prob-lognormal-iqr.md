---
title: "对数正态分布实算：计算中间一半的跨度"
description: "压缩后对象的大小，取自然对数后的均值为 2，标准差为 0.5。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
pubDate: 2026-10-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

四分位距约为 **5.07885344**。

## 用 Java 计算
分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LogNormalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LogNormalDistribution(2, 0.5);
        double value = d.inverseCumulativeProbability(0.75) - d.inverseCumulativeProbability(0.25);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
5.07885344
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · LogNormalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LogNormalDistribution.java)
- [对数正态分布实算：通过第一道门槛后还会走多远](/zh/blog/java-prob-lognormal-conditional/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

把中位数 7.3890561 标在 5.2738209 和 10.3526743 之间。左半段宽 2.1152352，右半段宽 2.9636182。只报一个跨度，读者很难看出中间这批数据往哪边挤。

## 思考

若把 `LogNormalDistribution(2, 0.5)` 产生的每个观测值都乘二再加一，两个四分位点和跨度分别会变成多少？
