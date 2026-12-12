---
title: "伽马分布实算：反推九成覆盖门槛"
description: "三个独立指数等待阶段，每阶段的平均时长是 2 秒。反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。"
pubDate: 2026-11-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

资料归档日为 2026-11-10，本文首次发布于 2026-12-12。

三个独立指数等待阶段，每阶段的平均时长是 2 秒。

## 从模型假设写到 Java 算式
反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。

安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GammaDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GammaDistribution(3, 2);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 复算这个数值

```text
10.64464068
```
这次用 Commons Math 3.6.1 求值，并用 SciPy 的独立实现复算了同一组参数。这个数字描述上面假设的分布，应用到真实数据前要重新估计参数。

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · GammaDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GammaDistribution.java)
- [伽马分布实算：通过第一道门槛后还会走多远](/zh/blog/java-prob-gamma-conditional/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感
这里给的是尺度。把每秒发生次数填到尺度位置会把等待时间算反。

## 思考
业务想把覆盖率从 90% 调到 95%，会怎样改变门槛和剩余工作量？
