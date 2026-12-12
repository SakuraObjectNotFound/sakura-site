---
title: "莱维分布实算：区间内有多少概率"
description: "起点 0、尺度 1 的单侧重尾等待模型。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
pubDate: 2026-10-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

落在区间内的概率约为 **38.507735%**。

## 用 Java 计算
先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LevyDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LevyDistribution(0, 1);
        double value = d.cumulativeProbability(4) - d.cumulativeProbability(0.7);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.38507735
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · LevyDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LevyDistribution.java)
- [莱维分布实算：换算一千个窗口的超限次数期望](/zh/blog/java-prob-levy-overflow/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感
均值在这个模型下发散；用有限样本的均值制定上限会严重依赖最大的观测。

## 思考
如果报表把下端点也收入，离散计数的测试需要怎样改？
