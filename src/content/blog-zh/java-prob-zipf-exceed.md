---
title: "齐普夫分布实算：超过门槛的概率"
description: "30 个键按热度排名，指数为 1.3 的查找负载。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
pubDate: 2026-09-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

超过阈值的概率约为 **39.851995%**。

## 用 Java 计算
上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ZipfDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ZipfDistribution(30, 1.3);
        double value = 1.0 - d.cumulativeProbability(3);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.39851995
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · ZipfDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ZipfDistribution.java)
- [齐普夫分布实算：反推九成覆盖门槛](/zh/blog/java-prob-zipf-p90/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

把阈值 3 画在累计概率图上，曲线上读到的是 60.1480046%。我会在图的右侧另标 39.8519954%，让看告警的人一眼看清统计的是哪一边。

## 思考

用 `ZipfDistribution(30, 1.3)` 估算，样本量从 100 增至 1,000，超过 3 的预期条数和所占比例各会怎样变化？
