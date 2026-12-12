---
title: "卡方分布实算：区间内有多少概率"
description: "六个独立标准正态残差的平方和。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
pubDate: 2026-05-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

落在区间内的概率约为 **63.526876%**。

## 用 Java 计算
先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。

把代码存为 `Demo.java`，在 JDK 17 环境下运行 `jbang Demo.java`。首次运行时，JBang 会按文件开头列出的版本下载依赖。
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ChiSquaredDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ChiSquaredDistribution(6);
        double value = d.cumulativeProbability(9) - d.cumulativeProbability(3);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.63526876
```
这次用 Commons Math 3.6.1 求值，并用 SciPy 的独立实现复算了同一组参数。这个数字描述上面假设的分布，应用到真实数据前要重新估计参数。

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · ChiSquaredDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ChiSquaredDistribution.java)
- [卡方分布实算：超过门槛的概率](/zh/blog/java-prob-chisquared-exceed/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感
相关残差会破坏这组六个自由度的解释，检查采样来源和标准化方式。

## 思考
如果报表把下端点也收入，离散计数的测试需要怎样改？
