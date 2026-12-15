---
title: "帕累托分布实算：区间内有多少概率"
description: "最低 2 MB、形状参数为 3 的大对象大小模型，区间为 (2.5, 5]。拿两次累计概率做减法，夹在这段区间里的约有 44.8%。"
pubDate: 2026-12-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

落在区间内的概率约为 **44.8%**。

## 用 Java 计算
先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ParetoDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ParetoDistribution(2, 3);
        double value = d.cumulativeProbability(5) - d.cumulativeProbability(2.5);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.44800000
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · ParetoDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ParetoDistribution.java)
- [帕累托分布实算：计算中间一半的跨度](/zh/blog/java-prob-pareto-iqr/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

我把 2.5 和 5 两处的累计概率分开记。走到 5 时已覆盖 93.6%，其中 48.8% 落在 2.5 或更低。两次累计相减，留下的才是这段区间。

## 思考

在连续的帕累托分布模型中，把端点 2.5 包含进来会怎样？如果测量值先四舍五入，计数还会一样吗？
