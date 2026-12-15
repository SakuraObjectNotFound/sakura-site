---
title: "学生 t 分布实算：反推九成覆盖门槛"
description: "七个自由度下标准化均值误差的参考分布。从九成这个目标倒着找门槛，找到的第 90 百分位约为 1.41492393。"
pubDate: 2026-06-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

第 90 百分位数约为 **1.41492393**。

## 用 Java 计算
反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.TDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new TDistribution(7);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
1.41492393
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · TDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/TDistribution.java)
- [学生 t 分布实算：计算中间一半的跨度](/zh/blog/java-prob-t-iqr/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

我把分位点 1.4149239 代回累计函数核算，覆盖率约为 90%。上线时如果把这个门槛存成整数，还得用实际保存的值再算一遍。

## 思考

按 `TDistribution(7)` 计算，门槛 1.4149239 向下取整后还能覆盖 90% 吗？应该如何验证？
