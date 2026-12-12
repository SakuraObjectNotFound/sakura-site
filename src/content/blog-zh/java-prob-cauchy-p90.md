---
title: "柯西分布实算：反推九成覆盖门槛"
description: "位置为零、尺度为一的重尾残差，用来检验尾部预算。反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。"
pubDate: 2026-05-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

资料归档日为 2026-05-13，本文首次发布于 2026-12-12。

位置为零、尺度为一的重尾残差，用来检验尾部预算。

## 从模型假设写到 Java 算式
反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。

安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.CauchyDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new CauchyDistribution(0, 1);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 复算这个数值

```text
3.07768354
```
这次用 Commons Math 3.6.1 求值，并用 SciPy 的独立实现复算了同一组参数。这个数字描述上面假设的分布，应用到真实数据前要重新估计参数。

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · CauchyDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/CauchyDistribution.java)
- [柯西分布实算：区间内有多少概率](/zh/blog/java-prob-cauchy-band/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感
柯西分布的均值和方差没有定义，分位点在这里更适合做记录。

## 思考
业务想把覆盖率从 90% 调到 95%，会怎样改变门槛和剩余工作量？
