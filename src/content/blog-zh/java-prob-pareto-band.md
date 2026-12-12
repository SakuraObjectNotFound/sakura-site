---
title: "帕累托分布实算：区间内有多少概率"
description: "最低 2 MB、形状参数为 3 的大对象大小模型。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
pubDate: 2026-12-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

资料归档日为 2026-12-06，本文首次发布于 2026-12-12。

最低 2 MB、形状参数为 3 的大对象大小模型。

## 从模型假设写到 Java 算式
先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。

安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ParetoDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ParetoDistribution(2, 3);
        double value = d.cumulativeProbability(5) - d.cumulativeProbability(2.5);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 复算这个数值

```text
0.44800000
```
这次用 Commons Math 3.6.1 求值，并用 SciPy 的独立实现复算了同一组参数。这个数字描述上面假设的分布，应用到真实数据前要重新估计参数。

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · ParetoDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ParetoDistribution.java)
- [帕累托分布实算：计算中间一半的跨度](/zh/blog/java-prob-pareto-iqr/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感
最小值是建模门槛。要把更小的文件纳入容量估计，需要另外统计它们。

## 思考
如果报表把下端点也收入，离散计数的测试需要怎样改？
