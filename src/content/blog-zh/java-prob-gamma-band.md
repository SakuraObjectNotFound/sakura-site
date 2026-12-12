---
title: "伽马分布实算：区间内有多少概率"
description: "三个独立指数等待阶段，每阶段的平均时长是 2 秒。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
pubDate: 2026-05-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

落在区间内的概率约为 **43.857311%**。

## 用 Java 计算
先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GammaDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GammaDistribution(3, 2);
        double value = d.cumulativeProbability(8) - d.cumulativeProbability(4);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.43857311
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · GammaDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GammaDistribution.java)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感
这里给的是尺度。把每秒发生次数填到尺度位置会把等待时间算反。

## 思考
如果报表把下端点也收入，离散计数的测试需要怎样改？
