---
title: "齐普夫分布实算：通过第一道门槛后还会走多远"
description: "30 个键按热度排名，指数为 1.3 的查找负载，两道门槛为 2 → 7。只让已越过低门槛的样本投票，约 46.991685% 还能越过高门槛。"
pubDate: 2026-06-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

条件概率约为 **46.991685%**。

## 用 Java 计算
所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ZipfDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ZipfDistribution(30, 1.3);
        double value = (1.0 - d.cumulativeProbability(7)) / (1.0 - d.cumulativeProbability(2));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.46991685
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · ZipfDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ZipfDistribution.java)
- [齐普夫分布实算：检查中位门槛的实际覆盖率](/zh/blog/java-prob-zipf-median-check/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

若先丢掉未过 2 的记录，留下的是原样本的 48.6133003%。能超过 7 的占原样本 22.8442087%。所以图表里的 46.9916845% 要把分母标成“已过 2 的记录”。

## 思考

已知有 500 条齐普夫分布样本超过 2，按这个模型估计，其中多少条还会超过 7？
