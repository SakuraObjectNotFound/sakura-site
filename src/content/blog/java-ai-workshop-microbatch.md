---
title: "Computing the effective batch with gradient accumulation"
description: "Two data-parallel replicas process eight examples each and accumulate several microsteps before an update."
pubDate: 2026-02-07
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "AI Engineering"]
featured: false
draft: false
summaryZh: "两个数据并行副本各处理 8 个样本，再累计若干微步才更新一次参数。"
---

Two workers each take four microsteps with three examples per step. With distinct inputs and full batches, one update covers 24 examples.

## Java 17 · `java Demo.java`

```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1","4","8"}) {
            System.out.println(2*8*Integer.parseInt(s));
        }
    }
}
```

**Output**

```text
16
64
128
```

## The last three microsteps

A microstep carries sixteen samples across replicas. I planned four steps but only three remain. I use a scalar for each step's mean contribution and make the final step larger to expose the normalization choice.

[Code and expected output](/downloads/sakura-java-labs-20261215.zip) · Add the following lines at the end of `main`.

```java
double[] means = {1, 1, 4};
double sum = 0;
for (double g : means) sum += g;
System.out.println(16 * means.length);
System.out.println(sum / 4 + " " + sum / means.length);
System.out.println((16 + 16 + 4 * 4) / 36.0);
```

**Additional output**

```text
48
1.5 2.0
1.3333333333333333
```

With forty-eight examples, dividing by four scales the intended mean down to three quarters. The last line shrinks the third step to four examples. Equal step weighting now fails too. Each step contributes sixteen to the numerator, and the total count is thirty-six.

I log the actual example count per update and locate averaging in the training stack. This scalar experiment isolates the denominator. It makes no claim of bitwise equivalence for runs with stochastic layers.

## Sources and further reading

- [Counting padding waste in a variable-length batch](/blog/java-ai-workshop-pad-waste/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [How temperature changes the odds of two candidates](/blog/java-ai-workshop-temperature-gap/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Weight by actual counts for a partial final batch or unequal replica sizes.

## A question to consider

The last update receives three of four scheduled accumulation steps. How many examples contributed if you update immediately?
