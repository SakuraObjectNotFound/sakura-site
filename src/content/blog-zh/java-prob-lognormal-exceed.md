---
title: "用 Java 估算超过 8 MiB 的压缩包占比"
description: "上传上限为 8 MiB，恰好等于上限仍能通过。用对数正态分布模型估计超限比例，并核对模型假设。"
pubDate: 2026-12-02
firstPublished: 2026-12-12
updatedDate: "2026-12-26"
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

上传页面写着“压缩后最多 8 MiB”。一份文件已经拿到手，数一数字节就能判断，8 MiB 是 `8 × 1024 × 1024 = 8,388,608` 字节。要是想预估明天每一百次上传里会拦下几次，文件还没来，得先对大小的分布做一个假设。

用 `X` 记压缩后的大小，单位是 MiB。把每个大小取自然对数，假设得到的 `ln(X)` 服从均值为 2、标准差为 0.5 的正态分布。按这个模型，每百次上传约有 44 次超限。

## 先算能通过的比例

`cumulativeProbability(8)` 得到的是 `P(X ≤ 8)`，约为 56.31%。大小刚好为 8 MiB 的文件可以通过。用 1 减去这个值，就得到超限概率 `P(X > 8)`，约为 **43.69%**。

传给构造函数的 2 和 0.5 都在对数尺度上。可以用中位数检查单位，`exp(2)` 约等于 7.39 MiB。门槛比中位数高一点，因此超限比例应该略低于一半。

## 在 Java 里验证

用 `java -version` 确认版本为 17。把下方代码保存成 `Demo.java`，将 [commons-math3-3.6.1.jar](https://repo.maven.apache.org/maven2/org/apache/commons/commons-math3/3.6.1/commons-math3-3.6.1.jar) 放入同一目录，在那里执行 `java -cp "commons-math3-3.6.1.jar" Demo.java`。直接用 JDK 运行时，第一行 `//DEPS` 只是一行注释。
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

只统计传上来的压缩包，8 MiB 这道关设得简直完美，超限的一个也没有。等我把计数器往门外挪一步，排在那儿没进来的文件才算有机会提意见。

## 思考

只按大小验收。甲包恰好 8 MiB，乙包多一个字节。界面按一位小数显示，两边都是 8.0 MiB。哪一份能过？日志里每份文件只准多记一个整数，记什么才能事后重判？
