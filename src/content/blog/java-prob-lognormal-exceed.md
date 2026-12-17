---
title: "How often will a compressed file exceed 8 MiB? A Java example"
description: "An upload endpoint accepts compressed files up to 8 MiB (threshold 8). Landing on the line doesn’t count. The chance of going over is about 43.69%."
pubDate: 2026-12-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "上传接口允许单个压缩包最大为 8 MiB，阈值为 8。刚好踩在线上不算出界，这次越线概率约为 43.69%。"
---

Let `X` be the compressed file size in MiB. Assume its natural logarithm, `ln(X)`, has a normal distribution with mean 2 and standard deviation 0.5. Under that model, about 44 uploads in every 100 exceed the limit.

## Start with the files that fit

`cumulativeProbability(8)` gives `P(X ≤ 8)`, about 56.31%. A file of exactly 8 MiB fits. Subtract that probability from 1 to get `P(X > 8)`, about **43.69%**.

Both constructor arguments describe the logarithm of file size. The median gives us a quick check on the units. It is `exp(2)`, about 7.39 MiB. The limit sits just above the median, so we expect a little under half the files to exceed it.

## Check the estimate in Java

Save this as `Demo.java` and run `jbang Demo.java` with JDK 17. JBang downloads the dependencies listed at the top on the first run.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LogNormalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LogNormalDistribution(2, 0.5);
        double value = 1.0 - d.cumulativeProbability(8);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.43688049
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · LogNormalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LogNormalDistribution.java)
- [LogNormal distribution — Measuring the width of the middle half](/labs/java-prob/?case=java-prob-lognormal-iqr)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

I would compare the estimate with the rejection rate in the request logs. A list of successfully stored files leaves out every upload that crossed the limit. To estimate the rate, I need the rejected requests in the denominator too.

## A question to consider

The interface rounds file sizes to one decimal place. Two uploads both show 8.0 MiB, yet only one succeeds. Which measurement would you add to the log to explain why the second upload failed?
