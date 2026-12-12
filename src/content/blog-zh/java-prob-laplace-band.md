---
title: "拉普拉斯分布实算：区间内有多少概率"
description: "以零为中心、尺度为 2 像素的位置残差。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
pubDate: 2026-06-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

落在区间内的概率约为 **70.44952%**。

## 用 Java 计算
先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LaplaceDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LaplaceDistribution(0, 2);
        double value = d.cumulativeProbability(3) - d.cumulativeProbability(-2);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.70449520
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · LaplaceDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LaplaceDistribution.java)
- [拉普拉斯分布实算：反推九成覆盖门槛](/zh/blog/java-prob-laplace-p90/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感
正负误差会在均值里抵消，查看区间两侧才能看到偏离方向。

## 思考
如果报表把下端点也收入，离散计数的测试需要怎样改？
