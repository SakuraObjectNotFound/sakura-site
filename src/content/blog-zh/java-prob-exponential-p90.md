---
title: "指数分布实算：反推九成覆盖门槛"
description: "稳定队列中两次到达的间隔，平均间隔为 6 秒。反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。"
pubDate: 2026-06-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

第 90 百分位数约为 **13.81551056**。

## 用 Java 计算
反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。

把代码存为 `Demo.java`，在 JDK 17 环境下运行 `jbang Demo.java`。首次运行时，JBang 会按文件开头列出的版本下载依赖。
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ExponentialDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ExponentialDistribution(6);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
13.81551056
```
这次用 Commons Math 3.6.1 求值，并用 SciPy 的独立实现复算了同一组参数。这个数字描述上面假设的分布，应用到真实数据前要重新估计参数。

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · ExponentialDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ExponentialDistribution.java)
- [指数分布实算：区间内有多少概率](/zh/blog/java-prob-exponential-band/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感
指数等待有无记忆性。若任务按整点成批进入，先检查这个假设。

## 思考
业务想把覆盖率从 90% 调到 95%，会怎样改变门槛和剩余工作量？
