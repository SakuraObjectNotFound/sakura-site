---
title: "拉普拉斯分布实算：反推九成覆盖门槛"
description: "以零为中心、尺度为 2 像素的位置残差。从九成这个目标倒着找门槛，找到的第 90 百分位约为 3.21887582。"
pubDate: 2026-04-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

第 90 百分位数约为 **3.21887582**。

## 用 Java 计算
反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LaplaceDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LaplaceDistribution(0, 2);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
3.21887582
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · LaplaceDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LaplaceDistribution.java)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

我把分位点 3.2188758 代回累计函数核算，覆盖率约为 90%。上线时如果把这个门槛存成整数，还得用实际保存的值再算一遍。

## 思考

按 `LaplaceDistribution(0, 2)` 计算，门槛 3.2188758 向下取整后还能覆盖 90% 吗？应该如何验证？
