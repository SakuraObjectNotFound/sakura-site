---
title: "指数分布实算：计算中间一半的跨度"
description: "稳定队列中两次到达的间隔，平均间隔为 6 秒。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
pubDate: 2026-04-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

四分位距约为 **6.59167373**。

## 用 Java 计算
分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ExponentialDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ExponentialDistribution(6);
        double value = d.inverseCumulativeProbability(0.75) - d.inverseCumulativeProbability(0.25);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
6.59167373
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · ExponentialDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ExponentialDistribution.java)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

把中位数 4.1588831 标在 1.7260924 和 8.3177662 之间。左半段宽 2.4327906，右半段宽 4.1588831。只报一个跨度，读者很难看出中间这批数据往哪边挤。

## 思考

若把 `ExponentialDistribution(6)` 产生的每个观测值都乘二再加一，两个四分位点和跨度分别会变成多少？
