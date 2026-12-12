---
title: "Gumbel distribution — Finding a cutoff for 90% coverage"
description: "A model for block maxima with location ten and scale two. The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff."
pubDate: 2026-10-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "位置为 10、尺度为 2 的分块极大值模型。反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。"
---

90th percentile ≈ **14.50073465**.

## Calculate it in Java
The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GumbelDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GumbelDistribution(10, 2);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
14.50073465
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · GumbelDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GumbelDistribution.java)
- [Gumbel distribution — Measuring the width of the middle half](/blog/java-prob-gumbel-iqr/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

Putting the quantile 14.5007347 back through the cumulative function gives about 90% coverage. If the service stores only whole numbers, I would repeat that check with the stored cutoff.

## A question to consider

Round the cutoff 14.5007347 down to a whole number. Would `GumbelDistribution(10, 2)` still cover 90%, and how would you check?
