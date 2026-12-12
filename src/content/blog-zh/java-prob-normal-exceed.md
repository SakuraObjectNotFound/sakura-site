---
title: "正态分布实算：超过门槛的概率"
description: "正常负载时一次批处理耗时，均值 12 毫秒，标准差 2 毫秒。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
pubDate: 2026-09-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

超过阈值的概率约为 **40.129367%**。

## 用 Java 计算
上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.NormalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new NormalDistribution(12, 2);
        double value = 1.0 - d.cumulativeProbability(12.5);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.40129367
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · NormalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/NormalDistribution.java)
- [正态分布实算：换算一千个窗口的超限次数期望](/zh/blog/java-prob-normal-overflow/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

把阈值 12.5 画在累计概率图上，曲线上读到的是 59.8706326%。我会在图的右侧另标 40.1293674%，让看告警的人一眼看清统计的是哪一边。

## 思考

用 `NormalDistribution(12, 2)` 估算，样本量从 100 增至 1,000，超过 12.5 的预期条数和所占比例各会怎样变化？
