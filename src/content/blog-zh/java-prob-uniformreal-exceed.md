---
title: "连续均匀分布实算：超过门槛的概率"
description: "在 2 到 8 秒之间均匀撒开的重试抖动。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
pubDate: 2026-05-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

超过阈值的概率约为 **58.333333%**。

## 用 Java 计算
上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.UniformRealDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new UniformRealDistribution(2, 8);
        double value = 1.0 - d.cumulativeProbability(4.5);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.58333333
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · UniformRealDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/UniformRealDistribution.java)
- [连续均匀分布实算：换算一千个窗口的超限次数期望](/zh/blog/java-prob-uniformreal-overflow/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

把阈值 4.5 画在累计概率图上，曲线上读到的是 41.6666667%。我会在图的右侧另标 58.3333333%，让看告警的人一眼看清统计的是哪一边。

## 思考

用 `UniformRealDistribution(2, 8)` 估算，样本量从 100 增至 1,000，超过 4.5 的预期条数和所占比例各会怎样变化？
