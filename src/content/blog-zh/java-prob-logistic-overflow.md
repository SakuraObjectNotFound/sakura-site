---
title: "逻辑斯蒂分布实算：换算一千个窗口的超限次数期望"
description: "中位数为 5、尺度为 1.5 的连续阈值模型。把每次超限的指示变量相加。若每次的边际概率相同，期望总数等于规模乘以单次概率，日与日之间的波动另算。"
pubDate: 2026-10-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

每 1,000 次预计超限的次数约为 **208.60852733**。

## 用 Java 计算
把每次超限的指示变量相加。若每次的边际概率相同，期望总数等于规模乘以单次概率，日与日之间的波动另算。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LogisticDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LogisticDistribution(5, 1.5);
        double value = 1000 * (1.0 - d.cumulativeProbability(7));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
208.60852733
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · LogisticDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LogisticDistribution.java)
- [逻辑斯蒂分布实算：反推九成覆盖门槛](/zh/blog/java-prob-logistic-p90/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

每个窗口超过 7 的概率为 20.8608527%。我会把窗口数改为 250 再心算一次，预期条数为 52.1521318。这个数可以带小数，某一批实际发生的次数只能是整数。

## 思考

晚间有 750 个窗口，若超限概率只有本例逻辑斯蒂分布估值的一半，全天这 1,000 个窗口一共预计有几次超限？
