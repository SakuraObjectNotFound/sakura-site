---
title: "帕斯卡分布实算：区间内有多少概率"
description: "每次成功率为 0.4，直到收集到三次成功前出现的失败次数。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
pubDate: 2026-11-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

资料归档日为 2026-11-09，本文首次发布于 2026-12-12。

每次成功率为 0.4，直到收集到三次成功前出现的失败次数。

## 从模型假设写到 Java 算式
先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。

安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.PascalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new PascalDistribution(3, 0.4);
        double value = d.cumulativeProbability(7) - d.cumulativeProbability(2);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 复算这个数值

```text
0.51527025
```
这次用 Commons Math 3.6.1 求值，并用 SciPy 的独立实现复算了同一组参数。这个数字描述上面假设的分布，应用到真实数据前要重新估计参数。

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · PascalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/PascalDistribution.java)
- [帕斯卡分布实算：反推九成覆盖门槛](/zh/blog/java-prob-pascal-p90/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感
这条计数轴只记失败。排班需要总尝试数时，还要加上三次成功。

## 思考
如果报表把下端点也收入，离散计数的测试需要怎样改？
