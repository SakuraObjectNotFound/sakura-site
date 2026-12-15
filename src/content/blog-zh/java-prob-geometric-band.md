---
title: "几何分布实算：区间内有多少概率"
description: "单次成功率 0.25 时，第一次成功前累计的失败次数，区间为 (1, 5]。拿两次累计概率做减法，夹在这段区间里的约有 38.452148%。"
pubDate: 2026-03-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

落在区间内的概率约为 **38.452148%**。

## 用 Java 计算
先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GeometricDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GeometricDistribution(0.25);
        double value = d.cumulativeProbability(5) - d.cumulativeProbability(1);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.38452148
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · GeometricDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GeometricDistribution.java)
- [几何分布实算：超过门槛的概率](/zh/blog/java-prob-geometric-exceed/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

我把 1 和 5 两处的累计概率分开记。走到 5 时已覆盖 82.2021484%，其中 43.75% 落在 1 或更低。两次累计相减，留下的才是这段区间。单算 1 这个取值还占 18.75%。

## 思考

若把 1 也计入 几何分布的这段区间，新的概率是多少？
