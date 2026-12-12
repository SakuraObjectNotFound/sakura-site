---
title: "学生 t 分布实算：超过门槛的概率"
description: "七个自由度下标准化均值误差的参考分布。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
pubDate: 2026-07-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

超过阈值的概率约为 **17.530833%**。

## 用 Java 计算
上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.TDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new TDistribution(7);
        double value = 1.0 - d.cumulativeProbability(1);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.17530833
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · TDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/TDistribution.java)
- [学生 t 分布实算：反推九成覆盖门槛](/zh/blog/java-prob-t-p90/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感
自由度决定尾部厚度。同一门槛在小样本与大样本下对应的概率不同。

## 思考
如果门槛恰好等于一个常见观测值，告警的比较符应该怎样选？
