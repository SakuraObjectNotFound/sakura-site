---
title: "Gumbel distribution — Sizing the share above a cutoff"
description: "A model for block maxima with location ten and scale two. A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget."
pubDate: 2026-04-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "位置为 10、尺度为 2 的分块极大值模型。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
---

Probability above the cutoff ≈ **30.779937%**.

## Calculate it in Java
A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GumbelDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GumbelDistribution(10, 2);
        double value = 1.0 - d.cumulativeProbability(12);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.30779937
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · GumbelDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GumbelDistribution.java)
- [Gumbel distribution — Converting a tail into an expected count](/blog/java-prob-gumbel-overflow/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

The cumulative curve reads 69.2200628% at 12. I would mark the upper tail separately as 30.7799372% so the alert has an unambiguous direction.

## A question to consider

With `GumbelDistribution(10, 2)`, what happens to the expected count above 12 and its share when the sample grows from 100 to 1,000?
