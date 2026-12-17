---
title: "用 Java 估算超过 8 MiB 的压缩包占比"
description: "上传接口允许单个压缩包最大为 8 MiB，阈值为 8。刚好踩在线上不算出界，这次越线概率约为 43.69%。"
pubDate: 2026-12-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

设 `X` 是文件大小，单位为 MiB。我们对一批文件的大小取自然对数，假设 `ln(X)` 服从正态分布，均值为 2，标准差为 0.5。按这个模型，每 100 次上传里大约有 44 次超限。

## 先算能通过的比例

`cumulativeProbability(8)` 得到的是 `P(X ≤ 8)`，约为 56.31%。大小刚好为 8 MiB 的文件可以通过。用 1 减去这个值，就得到超限概率 `P(X > 8)`，约为 **43.69%**。

传给构造函数的 2 和 0.5 都在对数尺度上。可以用中位数检查单位，`exp(2)` 约等于 7.39 MiB。门槛比中位数高一点，因此超限比例应该略低于一半。

## 在 Java 里验证

把代码存为 `Demo.java`，在 JDK 17 环境下运行 `jbang Demo.java`。首次运行时，JBang 会按文件开头列出的版本下载依赖。
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LogNormalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LogNormalDistribution(2, 0.5);
        double value = 1.0 - d.cumulativeProbability(8);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.43688049
```
这次用 Commons Math 3.6.1 求值，并用 SciPy 的独立实现复算了同一组参数。这个数字描述上面假设的分布，应用到真实数据前要重新估计参数。

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · LogNormalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LogNormalDistribution.java)
- [对数正态分布实算：计算中间一半的跨度](/zh/labs/java-prob/?case=java-prob-lognormal-iqr)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

我会把模型的估计值和日志里真实的拒绝比例放在一起。日志若只收录上传成功的文件，越过门槛的那一段恰好全丢了。要估算超限比例，还得把被拒绝的请求计入总数。

## 思考

前端把文件大小四舍五入到一位小数。两份都显示为 8.0 MiB 的文件，一份上传成功，另一份被拒绝。你会在日志里多记哪个值来解释差异？
