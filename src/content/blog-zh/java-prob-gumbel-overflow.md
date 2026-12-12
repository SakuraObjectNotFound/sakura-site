---
title: "耿贝尔分布实算：换算一千个窗口的超限次数期望"
description: "位置为 10、尺度为 2 的分块极大值模型。把每次超限的指示变量相加。若每次的边际概率相同，期望总数等于规模乘以单次概率，日与日之间的波动另算。"
pubDate: 2026-03-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

每 1,000 次预计超限的次数约为 **126.57698151**。

## 用 Java 计算
把每次超限的指示变量相加。若每次的边际概率相同，期望总数等于规模乘以单次概率，日与日之间的波动另算。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GumbelDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GumbelDistribution(10, 2);
        double value = 1000 * (1.0 - d.cumulativeProbability(14));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
126.57698151
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · GumbelDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GumbelDistribution.java)
- [耿贝尔分布实算：通过第一道门槛后还会走多远](/zh/blog/java-prob-gumbel-conditional/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

每个窗口超过 14 的概率为 12.6576982%。我会把窗口数改为 250 再心算一次，预期条数为 31.6442454。这个数可以带小数，某一批实际发生的次数只能是整数。

## 思考

晚间有 750 个窗口，若超限概率只有本例耿贝尔分布估值的一半，全天这 1,000 个窗口一共预计有几次超限？
