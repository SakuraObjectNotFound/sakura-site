---
title: "威布尔分布实算：区间内有多少概率"
description: "形状参数 1.6、尺度 8 小时的器件寿命模型，区间为 (4, 10]。下界在门外，上界有座位，这段区间分到约 47.948258% 的概率。"
pubDate: 2026-09-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

落在区间内的概率约为 **47.948258%**。

## 用 Java 计算
先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.WeibullDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new WeibullDistribution(1.6, 8);
        double value = d.cumulativeProbability(10) - d.cumulativeProbability(4);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.47948258
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · WeibullDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/WeibullDistribution.java)
- [威布尔分布实算：计算中间一半的跨度](/zh/blog/java-prob-weibull-iqr/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

我把 4 和 10 两处的累计概率分开记。走到 10 时已覆盖 76.0470402%，其中 28.0987817% 落在 4 或更低。两次累计相减，留下的才是这段区间。

## 思考

在连续的威布尔分布模型中，把端点 4 包含进来会怎样？如果测量值先四舍五入，计数还会一样吗？
