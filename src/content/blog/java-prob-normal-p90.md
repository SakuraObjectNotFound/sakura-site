---
title: "Normal distribution — Finding a cutoff for 90% coverage"
description: "Batch duration under steady load, with a mean of 12 ms and a standard deviation of 2 ms. The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff."
pubDate: 2026-07-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "正常负载时一次批处理耗时，均值 12 毫秒，标准差 2 毫秒。反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。"
---

Archive date 2026-07-19. First published on 2026-12-12.

Batch duration under steady load, with a mean of 12 ms and a standard deviation of 2 ms.

## From the modelling assumptions to Java
The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.NormalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new NormalDistribution(12, 2);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
14.56310313
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · NormalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/NormalDistribution.java)
- [Normal distribution — Probability inside a service window](/blog/java-prob-normal-band/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections
A symmetric curve can conceal a second population of slow requests. Inspect those requests separately.

## A question to consider
How would raising coverage to 95% change the cutoff and the remaining workload?
