---
title: "连续均匀分布实算：换算一千个窗口的超限次数期望"
description: "在 2 到 8 秒之间均匀撒开的重试抖动。把每次超限的指示变量相加。若每次的边际概率相同，期望总数等于规模乘以单次概率，日与日之间的波动另算。"
pubDate: 2026-04-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

每 1,000 次预计超限的次数约为 **333.33333333**。

## 用 Java 计算
把每次超限的指示变量相加。若每次的边际概率相同，期望总数等于规模乘以单次概率，日与日之间的波动另算。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.UniformRealDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new UniformRealDistribution(2, 8);
        double value = 1000 * (1.0 - d.cumulativeProbability(6));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
333.33333333
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · UniformRealDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/UniformRealDistribution.java)
- [连续均匀分布实算：通过第一道门槛后还会走多远](/zh/blog/java-prob-uniformreal-conditional/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感
定时器量化会把连续时间压成少数时间桶，实际碰撞概率还依赖桶宽。

## 思考
如果上午和晚上的流量分布不同，该如何合并两段的期望计数？
