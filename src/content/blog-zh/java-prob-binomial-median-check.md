---
title: "二项分布实算：检查中位门槛的实际覆盖率"
description: "12 次独立作业中，每次有 0.3 的概率需要人工复核。先求中位门槛，再把门槛送回累计函数。离散分布的台阶可以让实际覆盖率大于请求的 0.5。"
pubDate: 2026-06-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

中位数处的累计概率约为 **72.365547%**。

## 用 Java 计算
先求中位门槛，再把门槛送回累计函数。离散分布的台阶可以让实际覆盖率大于请求的 0.5。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.BinomialDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new BinomialDistribution(12, 0.3);
        double value = d.cumulativeProbability(d.inverseCumulativeProbability(0.5));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.72365547
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · BinomialDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/BinomialDistribution.java)
- [二项分布实算：计算中间一半的跨度](/zh/blog/java-prob-binomial-iqr/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感
一个供应商故障可能让整批作业一起失败，这时独立试验的假设需要重查。

## 思考
若多个观测都落在中位门槛上，应怎样分配容量才能恰好分成两组？
