---
title: "耿贝尔分布实算：计算中间一半的跨度"
description: "位置为 10、尺度为 2 的分块极大值模型。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
pubDate: 2026-07-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

资料归档日为 2026-07-18，本文首次发布于 2026-12-12。

位置为 10、尺度为 2 的分块极大值模型。

## 从模型假设写到 Java 算式
分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。

安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GumbelDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GumbelDistribution(10, 2);
        double value = d.inverseCumulativeProbability(0.75) - d.inverseCumulativeProbability(0.25);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 复算这个数值

```text
3.14506717
```
这次用 Commons Math 3.6.1 求值，并用 SciPy 的独立实现复算了同一组参数。这个数字描述上面假设的分布，应用到真实数据前要重新估计参数。

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · GumbelDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GumbelDistribution.java)
- [耿贝尔分布实算：超过门槛的概率](/zh/blog/java-prob-gumbel-exceed/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感
最大值依赖分块方式。用每分钟与每小时的最大值拟合，会得到不同的参数。

## 思考
两个批次的四分位跨度相同，还应检查哪个位置量才能发现整体平移？
