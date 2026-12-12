---
title: "超几何分布实算：换算一千个窗口的超限次数期望"
description: "从 30 件库存中不放回抽查 6 件，库存中有 8 件带标记。把每次超限的指示变量相加。若每次的边际概率相同，期望总数等于规模乘以单次概率，日与日之间的波动另算。"
pubDate: 2026-11-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

资料归档日为 2026-11-22，本文首次发布于 2026-12-12。

从 30 件库存中不放回抽查 6 件，库存中有 8 件带标记。

## 从模型假设写到 Java 算式
把每次超限的指示变量相加。若每次的边际概率相同，期望总数等于规模乘以单次概率，日与日之间的波动另算。

安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.HypergeometricDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new HypergeometricDistribution(30, 8, 6);
        double value = 1000 * (1.0 - d.cumulativeProbability(3));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 复算这个数值

```text
29.35455349
```
这次用 Commons Math 3.6.1 求值，并用 SciPy 的独立实现复算了同一组参数。这个数字描述上面假设的分布，应用到真实数据前要重新估计参数。

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · HypergeometricDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/HypergeometricDistribution.java)
- [超几何分布实算：通过第一道门槛后还会走多远](/zh/blog/java-prob-hypergeometric-conditional/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感
抽查会改变剩余总体。当抽样占比高时是否放回会明显影响区间概率。

## 思考
如果上午和晚上的流量分布不同，该如何合并两段的期望计数？
