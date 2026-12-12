---
title: "齐普夫分布实算：计算中间一半的跨度"
description: "30 个键按热度排名，指数为 1.3 的查找负载。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
pubDate: 2026-10-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

四分位距约为 **6**。

## 用 Java 计算
分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ZipfDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ZipfDistribution(30, 1.3);
        double value = d.inverseCumulativeProbability(0.75) - d.inverseCumulativeProbability(0.25);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
6.00000000
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · ZipfDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ZipfDistribution.java)
- [齐普夫分布实算：超过门槛的概率](/zh/blog/java-prob-zipf-exceed/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感
排名从一开始。把未出现的键当作排名零会改变整个映射。

## 思考
两个批次的四分位跨度相同，还应检查哪个位置量才能发现整体平移？
