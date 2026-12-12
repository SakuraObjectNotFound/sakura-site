---
title: "贝塔分布实算：计算中间一半的跨度"
description: "取值在 0 到 1 的转化率，形状参数分别为 2 和 5。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
pubDate: 2026-12-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

资料归档日为 2026-12-04，本文首次发布于 2026-12-12。

取值在 0 到 1 的转化率，形状参数分别为 2 和 5。

## 从模型假设写到 Java 算式
分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。

安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.BetaDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new BetaDistribution(2, 5);
        double value = d.inverseCumulativeProbability(0.75) - d.inverseCumulativeProbability(0.25);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 复算这个数值

```text
0.22831657
```
这次用 Commons Math 3.6.1 求值，并用 SciPy 的独立实现复算了同一组参数。这个数字描述上面假设的分布，应用到真实数据前要重新估计参数。

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · BetaDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/BetaDistribution.java)
- [贝塔分布实算：区间内有多少概率](/zh/blog/java-prob-beta-band/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感
这是转化率本身的不确定性；下一批成功次数还取决于批次规模。

## 思考
两个批次的四分位跨度相同，还应检查哪个位置量才能发现整体平移？
