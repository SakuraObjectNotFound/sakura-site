---
title: "威布尔分布实算：计算中间一半的跨度"
description: "形状参数 1.6、尺度 8 小时的器件寿命模型。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
pubDate: 2026-04-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

四分位距约为 **6.13975563**。

## 用 Java 计算
分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.WeibullDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new WeibullDistribution(1.6, 8);
        double value = d.inverseCumulativeProbability(0.75) - d.inverseCumulativeProbability(0.25);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
6.13975563
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · WeibullDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/WeibullDistribution.java)
- [威布尔分布实算：超过门槛的概率](/zh/blog/java-prob-weibull-exceed/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

把中位数 6.3621792 标在 3.6720661 和 9.8118217 之间。左半段宽 2.6901132，右半段宽 3.4496425。只报一个跨度，读者很难看出中间这批数据往哪边挤。

## 思考

若把 `WeibullDistribution(1.6, 8)` 产生的每个观测值都乘二再加一，两个四分位点和跨度分别会变成多少？
