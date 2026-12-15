---
title: "指数分布实算：区间内有多少概率"
description: "稳定队列中两次到达的间隔，平均间隔为 6 秒，区间为 (3, 9]。这扇窗能接住多少概率？按左开右闭来算，约 38.34005%。"
pubDate: 2026-06-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

落在区间内的概率约为 **38.34005%**。

## 用 Java 计算
先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ExponentialDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ExponentialDistribution(6);
        double value = d.cumulativeProbability(9) - d.cumulativeProbability(3);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.38340050
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · ExponentialDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ExponentialDistribution.java)
- [指数分布实算：超过门槛的概率](/zh/blog/java-prob-exponential-exceed/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

我把 3 和 9 两处的累计概率分开记。走到 9 时已覆盖 77.686984%，其中 39.346934% 落在 3 或更低。两次累计相减，留下的才是这段区间。

## 思考

在连续的指数分布模型中，把端点 3 包含进来会怎样？如果测量值先四舍五入，计数还会一样吗？
