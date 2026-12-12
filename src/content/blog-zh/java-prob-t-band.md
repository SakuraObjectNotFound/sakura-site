---
title: "学生 t 分布实算：区间内有多少概率"
description: "七个自由度下标准化均值误差的参考分布。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
pubDate: 2026-08-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

落在区间内的概率约为 **78.1882%**。

## 用 Java 计算
先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.TDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new TDistribution(7);
        double value = d.cumulativeProbability(2) - d.cumulativeProbability(-1);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.78188200
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · TDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/TDistribution.java)
- [学生 t 分布实算：超过门槛的概率](/zh/blog/java-prob-t-exceed/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感
自由度决定尾部厚度。同一门槛在小样本与大样本下对应的概率不同。

## 思考
如果报表把下端点也收入，离散计数的测试需要怎样改？
