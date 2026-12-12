---
title: "威布尔分布实算：换算一千个窗口的超限次数期望"
description: "形状参数 1.6、尺度 8 小时的器件寿命模型。把每次超限的指示变量相加。若每次的边际概率相同，期望总数等于规模乘以单次概率，日与日之间的波动另算。"
pubDate: 2026-12-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

每 1,000 次预计超限的次数约为 **239.52959801**。

## 用 Java 计算
把每次超限的指示变量相加。若每次的边际概率相同，期望总数等于规模乘以单次概率，日与日之间的波动另算。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.WeibullDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new WeibullDistribution(1.6, 8);
        double value = 1000 * (1.0 - d.cumulativeProbability(10));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
239.52959801
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · WeibullDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/WeibullDistribution.java)
- [威布尔分布实算：通过第一道门槛后还会走多远](/zh/blog/java-prob-weibull-conditional/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

每个窗口超过 10 的概率为 23.9529598%。我会把窗口数改为 250 再心算一次，预期条数为 59.8823995。这个数可以带小数，某一批实际发生的次数只能是整数。

## 思考

晚间有 750 个窗口，若超限概率只有本例威布尔分布估值的一半，全天这 1,000 个窗口一共预计有几次超限？
