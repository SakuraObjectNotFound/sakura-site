---
title: "逻辑斯蒂分布实算：通过第一道门槛后还会走多远"
description: "中位数为 5、尺度为 1.5 的连续阈值模型。所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。"
pubDate: 2026-02-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

资料归档日为 2026-02-19，本文首次发布于 2026-12-12。

中位数为 5、尺度为 1.5 的连续阈值模型。

## 从模型假设写到 Java 算式
所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。

安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LogisticDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LogisticDistribution(5, 1.5);
        double value = (1.0 - d.cumulativeProbability(7)) / (1.0 - d.cumulativeProbability(4));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 复算这个数值

```text
0.31571172
```
这次用 Commons Math 3.6.1 求值，并用 SciPy 的独立实现复算了同一组参数。这个数字描述上面假设的分布，应用到真实数据前要重新估计参数。

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · LogisticDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LogisticDistribution.java)
- [逻辑斯蒂分布实算：计算中间一半的跨度](/zh/blog/java-prob-logistic-iqr/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感
尺度变大时阈值更分散；以一个阈值点的命中率推断整段曲线会漏掉这一点。

## 思考
如果第一道门槛提高，分母变小时还需要收集多少样本？
