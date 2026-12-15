---
title: "Laplace distribution — Finding a cutoff for 90% coverage"
description: "A positional residual centred at zero with scale two pixels. Start from 90% and work backwards. The 90th percentile is about 3.21887582."
pubDate: 2026-04-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "以零为中心、尺度为 2 像素的位置残差。从九成这个目标倒着找门槛，找到的第 90 百分位约为 3.21887582。"
---

90th percentile ≈ **3.21887582**.

## Calculate it in Java
The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LaplaceDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LaplaceDistribution(0, 2);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
3.21887582
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · LaplaceDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LaplaceDistribution.java)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

Putting the quantile 3.2188758 back through the cumulative function gives about 90% coverage. If the service stores only whole numbers, I would repeat that check with the stored cutoff.

## A question to consider

Round the cutoff 3.2188758 down to a whole number. Would `LaplaceDistribution(0, 2)` still cover 90%, and how would you check?
