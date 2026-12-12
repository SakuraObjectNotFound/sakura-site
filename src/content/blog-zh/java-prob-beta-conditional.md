---
title: "贝塔分布实算：通过第一道门槛后还会走多远"
description: "取值在 0 到 1 的转化率，形状参数分别为 2 和 5。所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。"
pubDate: 2026-08-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

资料归档日为 2026-08-07，本文首次发布于 2026-12-12。

取值在 0 到 1 的转化率，形状参数分别为 2 和 5。

## 从模型假设写到 Java 算式
所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。

安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.BetaDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new BetaDistribution(2, 5);
        double value = (1.0 - d.cumulativeProbability(0.5)) / (1.0 - d.cumulativeProbability(0.2));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 复算这个数值

```text
0.16689301
```
这次用 Commons Math 3.6.1 求值，并用 SciPy 的独立实现复算了同一组参数。这个数字描述上面假设的分布，应用到真实数据前要重新估计参数。

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · BetaDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/BetaDistribution.java)
- [贝塔分布实算：换算一千个窗口的超限次数期望](/zh/blog/java-prob-beta-overflow/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感
这是转化率本身的不确定性；下一批成功次数还取决于批次规模。

## 思考
如果第一道门槛提高，分母变小时还需要收集多少样本？
