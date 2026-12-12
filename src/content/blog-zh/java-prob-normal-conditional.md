---
title: "正态分布实算：通过第一道门槛后还会走多远"
description: "正常负载时一次批处理耗时，均值 12 毫秒，标准差 2 毫秒。所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。"
pubDate: 2026-12-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

条件概率约为 **22.944883%**。

## 用 Java 计算
所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。

把代码存为 `Demo.java`，在 JDK 17 环境下运行 `jbang Demo.java`。首次运行时，JBang 会按文件开头列出的版本下载依赖。
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.NormalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new NormalDistribution(12, 2);
        double value = (1.0 - d.cumulativeProbability(14)) / (1.0 - d.cumulativeProbability(11));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.22944883
```
这次用 Commons Math 3.6.1 求值，并用 SciPy 的独立实现复算了同一组参数。这个数字描述上面假设的分布，应用到真实数据前要重新估计参数。

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · NormalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/NormalDistribution.java)
- [正态分布实算：超过门槛的概率](/zh/blog/java-prob-normal-exceed/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感
分布左右对称，生产样本若有长尾，先从慢请求单独画图。

## 思考
如果第一道门槛提高，分母变小时还需要收集多少样本？
