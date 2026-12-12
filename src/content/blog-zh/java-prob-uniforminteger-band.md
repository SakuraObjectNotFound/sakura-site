---
title: "离散均匀分布实算：区间内有多少概率"
description: "调度器在整数槽位 2 到 8 之间等概率分配。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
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
两个端点都是可选槽位，容量计算要把上界也算进去。

## 思考
如果报表把下端点也收入，离散计数的测试需要怎样改？
