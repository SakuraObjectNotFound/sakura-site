---
title: "离散均匀分布实算：区间内有多少概率"
description: "调度器在整数槽位 2 到 8 之间等概率分配，区间为 (3, 6]。这扇窗能接住多少概率？按左开右闭来算，约 42.857143%。"
pubDate: 2026-02-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

落在区间内的概率约为 **42.857143%**。

## 用 Java 计算
先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.UniformIntegerDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new UniformIntegerDistribution(2, 8);
        double value = d.cumulativeProbability(6) - d.cumulativeProbability(3);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.42857143
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · UniformIntegerDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/UniformIntegerDistribution.java)
- [离散均匀分布实算：反推九成覆盖门槛](/zh/blog/java-prob-uniforminteger-p90/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

我把 3 和 6 两处的累计概率分开记。走到 6 时已覆盖 71.4285714%，其中 28.5714286% 落在 3 或更低。两次累计相减，留下的才是这段区间。单算 3 这个取值还占 14.2857143%。

## 思考

若把 3 也计入 离散均匀分布的这段区间，新的概率是多少？
