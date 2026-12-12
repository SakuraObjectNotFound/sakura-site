---
title: "二项分布实算：区间内有多少概率"
description: "12 次独立作业中，每次有 0.3 的概率需要人工复核。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
pubDate: 2026-01-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

落在区间内的概率约为 **70.858381%**。

## 用 Java 计算
先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。

把代码存为 `Demo.java`，在 JDK 17 环境下运行 `jbang Demo.java`。首次运行时，JBang 会按文件开头列出的版本下载依赖。
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.BinomialDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new BinomialDistribution(12, 0.3);
        double value = d.cumulativeProbability(6) - d.cumulativeProbability(2);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.70858381
```
这次用 Commons Math 3.6.1 求值，并用 SciPy 的独立实现复算了同一组参数。这个数字描述上面假设的分布，应用到真实数据前要重新估计参数。

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · BinomialDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/BinomialDistribution.java)
- [二项分布实算：换算一千个窗口的超限次数期望](/zh/blog/java-prob-binomial-overflow/)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感
一个供应商故障可能让整批作业一起失败，这时独立试验的假设需要重查。

## 思考
如果报表把下端点也收入，离散计数的测试需要怎样改？
