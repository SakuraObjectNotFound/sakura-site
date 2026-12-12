---
title: "威布尔分布实算：区间内有多少概率"
description: "形状参数 1.6、尺度 8 小时的器件寿命模型。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
pubDate: 2026-09-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

落在区间内的概率约为 **47.948258%**。

## 用 Java 计算
先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。

把代码存为 `Demo.java`，在 JDK 17 环境下运行 `jbang Demo.java`。首次运行时，JBang 会按文件开头列出的版本下载依赖。
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.WeibullDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new WeibullDistribution(1.6, 8);
        double value = d.cumulativeProbability(10) - d.cumulativeProbability(4);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.47948258
```
这次用 Commons Math 3.6.1 求值，并用 SciPy 的独立实现复算了同一组参数。这个数字描述上面假设的分布，应用到真实数据前要重新估计参数。

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · WeibullDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/WeibullDistribution.java)
- [威布尔分布实算：计算中间一半的跨度](/zh/blog/java-prob-weibull-iqr/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感
形状超过一时风险率随时间上升，整批更换时间会影响后续观测。

## 思考
如果报表把下端点也收入，离散计数的测试需要怎样改？
