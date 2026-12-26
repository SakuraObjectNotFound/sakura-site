---
title: "How often will a compressed file exceed 8 MiB? A Java example"
description: "Estimate the share of uploads above an inclusive 8 MiB limit and examine the assumptions of a lognormal model."
pubDate: 2026-12-02
firstPublished: 2026-12-12
updatedDate: "2026-12-26"
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "上传上限为 8 MiB，恰好等于上限仍能通过。用对数正态分布模型估计超限比例，并核对模型假设。"
---

An upload form allows compressed files up to 8 MiB. For a file already in hand, count its bytes. The limit is `8 × 1024 × 1024 = 8,388,608` bytes. To estimate how many of tomorrow’s hundred uploads will be rejected, we need an assumption about file sizes before the files arrive.

Let `X` be the compressed size in MiB. Take the natural logarithm of each size and assume the resulting `ln(X)` follows a normal distribution with mean 2 and standard deviation 0.5. Under that model, roughly 44 of every hundred uploads exceed the limit.

## Start with the files that fit

`cumulativeProbability(8)` gives `P(X ≤ 8)`, about 56.31%. A file of exactly 8 MiB fits. Subtract that probability from 1 to get `P(X > 8)`, about **43.69%**.

Both constructor arguments describe the logarithm of file size. The median gives us a quick check on the units. It is `exp(2)`, about 7.39 MiB. The limit sits just above the median, so we expect a little under half the files to exceed it.

## Check the estimate in Java

Check that `java -version` shows 17. Save the code as `Demo.java`. Download [commons-math3-3.6.1.jar](https://repo.maven.apache.org/maven2/org/apache/commons/commons-math3/3.6.1/commons-math3-3.6.1.jar) into the same directory and run `java -cp "commons-math3-3.6.1.jar" Demo.java` there. The JDK treats `//DEPS` on the first line as a comment.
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

Going by successful uploads alone, I could declare the 8 MiB limit a triumph. Zero oversized files. Move the counter just outside the door and the files we turned away finally get a say.

## A question to consider

Size is the only check. Archive A is exactly 8 MiB. B is one byte larger. Both display as 8.0 MiB to one decimal place. Which gets through? What one integer per file would let you verify the decision later?
