---
title: "卡方分布实算：超过门槛的概率"
description: "六个独立标准正态残差的平方和。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
pubDate: 2026-03-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

资料归档日为 2026-03-04，本文首次发布于 2026-12-12。

六个独立标准正态残差的平方和。

## 从模型假设写到 Java 算式
上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。

安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ChiSquaredDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ChiSquaredDistribution(6);
        double value = 1.0 - d.cumulativeProbability(6);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 复算这个数值

```text
0.42319008
```
这次用 Commons Math 3.6.1 求值，并用 SciPy 的独立实现复算了同一组参数。这个数字描述上面假设的分布，应用到真实数据前要重新估计参数。

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · ChiSquaredDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ChiSquaredDistribution.java)
- [卡方分布实算：换算一千个窗口的超限次数期望](/zh/blog/java-prob-chisquared-overflow/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感
相关残差会破坏这组六个自由度的解释，检查采样来源和标准化方式。

## 思考
如果门槛恰好等于一个常见观测值，告警的比较符应该怎样选？
