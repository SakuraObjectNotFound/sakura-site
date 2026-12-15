---
title: "泊松分布实算：区间内有多少概率"
description: "固定窗口内的消息条数，平均每窗 4 条，区间为 (2, 6]。拿两次累计概率做减法，夹在这段区间里的约有 65.122272%。"
pubDate: 2026-03-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

落在区间内的概率约为 **65.122272%**。

## 用 Java 计算
先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.PoissonDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new PoissonDistribution(4);
        double value = d.cumulativeProbability(6) - d.cumulativeProbability(2);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.65122272
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · PoissonDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/PoissonDistribution.java)
- [泊松分布实算：通过第一道门槛后还会走多远](/zh/blog/java-prob-poisson-conditional/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

我把 2 和 6 两处的累计概率分开记。走到 6 时已覆盖 88.9326022%，其中 23.8103306% 落在 2 或更低。两次累计相减，留下的才是这段区间。单算 2 这个取值还占 14.6525111%。

## 思考

若把 2 也计入 泊松分布的这段区间，新的概率是多少？
