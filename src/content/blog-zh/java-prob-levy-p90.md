---
title: "莱维分布实算：反推九成覆盖门槛"
description: "起点 0、尺度 1 的单侧重尾等待模型。反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。"
pubDate: 2026-03-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

第 90 百分位数约为 **63.32811768**。

## 用 Java 计算
反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LevyDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LevyDistribution(0, 1);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
63.32811768
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · LevyDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LevyDistribution.java)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感
均值在这个模型下发散；用有限样本的均值制定上限会严重依赖最大的观测。

## 思考
业务想把覆盖率从 90% 调到 95%，会怎样改变门槛和剩余工作量？
