---
title: "齐普夫分布实算：区间内有多少概率"
description: "30 个键按热度排名，指数为 1.3 的查找负载，区间为 (2, 7]。一段左开右闭的围栏，圈住的概率约为 25.769092%。"
pubDate: 2026-12-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

落在区间内的概率约为 **25.769092%**。

## 用 Java 计算
先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ZipfDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ZipfDistribution(30, 1.3);
        double value = d.cumulativeProbability(7) - d.cumulativeProbability(2);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.25769092
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · ZipfDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ZipfDistribution.java)
- [齐普夫分布实算：换算一千个窗口的超限次数期望](/zh/blog/java-prob-zipf-overflow/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

我把 2 和 7 两处的累计概率分开记。走到 7 时已覆盖 77.1557913%，其中 51.3866997% 落在 2 或更低。两次累计相减，留下的才是这段区间。单算 2 这个取值还占 14.8418293%。

## 思考

若把 2 也计入 齐普夫分布的这段区间，新的概率是多少？
