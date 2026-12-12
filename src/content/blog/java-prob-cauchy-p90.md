---
title: "Cauchy distribution — Finding a cutoff for 90% coverage"
description: "A heavy-tailed residual with location zero and scale one for testing a tail budget. The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff."
pubDate: 2026-05-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "位置为零、尺度为一的重尾残差，用来检验尾部预算。反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。"
---

90th percentile ≈ **3.07768354**.

## Calculate it in Java
The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.CauchyDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new CauchyDistribution(0, 1);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
3.07768354
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · CauchyDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/CauchyDistribution.java)
- [Cauchy distribution — Probability inside a service window](/blog/java-prob-cauchy-band/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

Putting the quantile 3.0776835 back through the cumulative function gives about 90% coverage. If the service stores only whole numbers, I would repeat that check with the stored cutoff.

## A question to consider

Round the cutoff 3.0776835 down to a whole number. Would `CauchyDistribution(0, 1)` still cover 90%, and how would you check?
