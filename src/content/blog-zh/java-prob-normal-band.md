---
title: "正态分布实算：区间内有多少概率"
description: "正常负载时一次批处理耗时，均值 12 毫秒，标准差 2 毫秒，区间为 (11, 14]。下界在门外，上界有座位，这段区间分到约 53.280721% 的概率。"
pubDate: 2026-01-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

落在区间内的概率约为 **53.280721%**。

## 用 Java 计算
先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.NormalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new NormalDistribution(12, 2);
        double value = d.cumulativeProbability(14) - d.cumulativeProbability(11);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.53280721
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · NormalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/NormalDistribution.java)
- [正态分布实算：计算中间一半的跨度](/zh/blog/java-prob-normal-iqr/)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

我把 11 和 14 两处的累计概率分开记。走到 14 时已覆盖 84.1344746%，其中 30.8537539% 落在 11 或更低。两次累计相减，留下的才是这段区间。

## 思考

在连续的正态分布模型中，把端点 11 包含进来会怎样？如果测量值先四舍五入，计数还会一样吗？
