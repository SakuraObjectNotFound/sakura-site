---
title: "对数正态分布实算：换算一千个窗口的超限次数期望"
description: "压缩后对象的大小，取自然对数后的均值为 2，标准差为 0.5。把每次超限的指示变量相加。若每次的边际概率相同，期望总数等于规模乘以单次概率，日与日之间的波动另算。"
pubDate: 2026-09-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

每 1,000 次预计超限的次数约为 **272.53296168**。

## 用 Java 计算
把每次超限的指示变量相加。若每次的边际概率相同，期望总数等于规模乘以单次概率，日与日之间的波动另算。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LogNormalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LogNormalDistribution(2, 0.5);
        double value = 1000 * (1.0 - d.cumulativeProbability(10));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
272.53296168
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · LogNormalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LogNormalDistribution.java)
- [对数正态分布实算：区间内有多少概率](/zh/blog/java-prob-lognormal-band/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

每个窗口超过 10 的概率为 27.2532962%。我会把窗口数改为 250 再心算一次，预期条数为 68.1332404。这个数可以带小数，某一批实际发生的次数只能是整数。

## 思考

晚间有 750 个窗口，若超限概率只有本例对数正态分布估值的一半，全天这 1,000 个窗口一共预计有几次超限？
