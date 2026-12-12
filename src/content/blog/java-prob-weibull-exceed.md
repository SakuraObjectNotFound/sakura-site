---
title: "Weibull distribution — Sizing the share above a cutoff"
description: "A component lifetime model with shape 1.6 and scale eight hours. A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget."
pubDate: 2026-03-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "形状参数 1.6、尺度 8 小时的器件寿命模型。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
---

Probability above the cutoff ≈ **44.591326%**.

## Calculate it in Java
A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.WeibullDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new WeibullDistribution(1.6, 8);
        double value = 1.0 - d.cumulativeProbability(7);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.44591326
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · WeibullDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/WeibullDistribution.java)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

The cumulative curve reads 55.4086736% at 7. I would mark the upper tail separately as 44.5913264% so the alert has an unambiguous direction.

## A question to consider

With `WeibullDistribution(1.6, 8)`, what happens to the expected count above 7 and its share when the sample grows from 100 to 1,000?
