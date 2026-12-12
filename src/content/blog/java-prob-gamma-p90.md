---
title: "Gamma distribution — Finding a cutoff for 90% coverage"
description: "Time spent in three independent exponential stages, each averaging two seconds. The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff."
pubDate: 2026-11-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "三个独立指数等待阶段，每阶段的平均时长是 2 秒。反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。"
---

90th percentile ≈ **10.64464068**.

## Calculate it in Java
The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GammaDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GammaDistribution(3, 2);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
10.64464068
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · GammaDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GammaDistribution.java)
- [Gamma distribution — Estimating a tail after the first cutoff](/blog/java-prob-gamma-conditional/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Putting the quantile 10.6446407 back through the cumulative function gives about 90% coverage. If the service stores only whole numbers, I would repeat that check with the stored cutoff.

The numbers agree with the [chi-square example with six degrees of freedom](/blog/java-prob-chisquared-p90/). A gamma distribution with shape 3 and scale 2 is precisely that chi-square distribution.

## A question to consider

Round the cutoff 10.6446407 down to a whole number. Would `GammaDistribution(3, 2)` still cover 90%, and how would you check?
