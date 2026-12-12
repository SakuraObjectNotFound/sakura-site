---
title: "泊松分布实算：区间内有多少概率"
description: "固定窗口内的消息条数，平均每窗 4 条。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
pubDate: 2026-03-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

落在区间内的概率约为 **65.122272%**。

## 用 Java 计算
先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。

把代码存为 `Demo.java`，在 JDK 17 环境下运行 `jbang Demo.java`。首次运行时，JBang 会按文件开头列出的版本下载依赖。
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.PoissonDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new PoissonDistribution(4);
        double value = d.cumulativeProbability(6) - d.cumulativeProbability(2);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.65122272
```
这次用 Commons Math 3.6.1 求值，并用 SciPy 的独立实现复算了同一组参数。这个数字描述上面假设的分布，应用到真实数据前要重新估计参数。

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · PoissonDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/PoissonDistribution.java)
- [泊松分布实算：通过第一道门槛后还会走多远](/zh/blog/java-prob-poisson-conditional/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感
窗口长度是参数的一部分。将一分钟的均值直接用于五分钟会错估积压。

## 思考
如果报表把下端点也收入，离散计数的测试需要怎样改？
