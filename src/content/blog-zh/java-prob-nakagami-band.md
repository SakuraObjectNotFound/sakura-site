---
title: "中上分布实算：区间内有多少概率"
description: "形状 2、展布参数 3 的非负幅度，区间为 (1, 2]。把两个端点当检票口，过了第一关、没超第二关的概率约为 60.092254%。"
pubDate: 2026-07-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

落在区间内的概率约为 **60.092254%**。

## 用 Java 计算
先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.NakagamiDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new NakagamiDistribution(2, 3);
        double value = d.cumulativeProbability(2) - d.cumulativeProbability(1);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.60092254
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · NakagamiDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/NakagamiDistribution.java)
- [中上分布实算：反推九成覆盖门槛](/zh/blog/java-prob-nakagami-p90/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

我把 1 和 2 两处的累计概率分开记。走到 2 时已覆盖 74.5227346%，其中 14.4304802% 落在 1 或更低。两次累计相减，留下的才是这段区间。

## 思考

在连续的中上分布模型中，把端点 1 包含进来会怎样？如果测量值先四舍五入，计数还会一样吗？
