---
title: "指数分布实算：换算一千个窗口的超限次数期望"
description: "稳定队列中两次到达的间隔，平均间隔为 6 秒。把每次超限的指示变量相加。若每次的边际概率相同，期望总数等于规模乘以单次概率，日与日之间的波动另算。"
pubDate: 2026-10-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

每 1,000 次预计超限的次数约为 **223.13016015**。

## 用 Java 计算
把每次超限的指示变量相加。若每次的边际概率相同，期望总数等于规模乘以单次概率，日与日之间的波动另算。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ExponentialDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ExponentialDistribution(6);
        double value = 1000 * (1.0 - d.cumulativeProbability(9));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
223.13016015
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · ExponentialDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ExponentialDistribution.java)
- [指数分布实算：通过第一道门槛后还会走多远](/zh/blog/java-prob-exponential-conditional/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

每个窗口超过 9 的概率为 22.313016%。我会把窗口数改为 250 再心算一次，预期条数为 55.78254。这个数可以带小数，某一批实际发生的次数只能是整数。

## 思考

晚间有 750 个窗口，若超限概率只有本例指数分布估值的一半，全天这 1,000 个窗口一共预计有几次超限？
