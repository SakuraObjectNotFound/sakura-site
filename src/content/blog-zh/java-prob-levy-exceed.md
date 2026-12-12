---
title: "莱维分布实算：超过门槛的概率"
description: "起点 0、尺度 1 的单侧重尾等待模型。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
pubDate: 2026-06-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

超过阈值的概率约为 **52.049988%**。

## 用 Java 计算
上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LevyDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LevyDistribution(0, 1);
        double value = 1.0 - d.cumulativeProbability(2);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.52049988
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · LevyDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LevyDistribution.java)
- [莱维分布实算：计算中间一半的跨度](/zh/blog/java-prob-levy-iqr/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

把阈值 2 画在累计概率图上，曲线上读到的是 47.9500122%。我会在图的右侧另标 52.0499878%，让看告警的人一眼看清统计的是哪一边。

## 思考

用 `LevyDistribution(0, 1)` 估算，样本量从 100 增至 1,000，超过 2 的预期条数和所占比例各会怎样变化？
