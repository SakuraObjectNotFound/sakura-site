---
title: "How temperature changes the odds of two candidates"
description: "Same scores, different odds. Who touched the temperature dial? Fix a logit gap of two between two tokens. Temperature rescales that gap before exponentiation and changes their odds."
pubDate: 2026-01-16
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "AI Engineering"]
featured: false
draft: false
summaryZh: "分数没动，赔率怎么变了？找找温度旋钮。固定两个词元的 logit 差值为 2。温度改变差值进入指数前的缩放，从而改变两者的赔率。"
---

Archive date 2026-01-16. First published on 2026-12-12.

Fix a logit gap of two between two tokens. Temperature rescales that gap before exponentiation and changes their odds.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
import java.util.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"0.5","1","2"}) {
            System.out.println(String.format(Locale.ROOT,"%.3f",Math.exp(2/Double.parseDouble(s))));
        }
    }
}
```

## Check the output

```text
54.598
7.389
2.718
```

## Same odds, different chance of winning

Candidates A and B score three and one at temperature one. Shift both scores by ten, then introduce C with the same score as A. What change would a display of A versus B odds hide?

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
for (double[] scores : new double[][]{{3,1}, {13,11}, {13,11,13}}) {
    double sum = 0;
    for (double x : scores) sum += Math.exp(x - scores[0]);
    double odds = Math.exp(scores[0] - scores[1]);
    System.out.printf(Locale.ROOT, "%.3f %.3f%n", odds, 1 / sum);
}
```

**Additional output**

```text
7.389 0.881
7.389 0.881
7.389 0.468
```

A leads B by two throughout, preserving the odds. In the last row the denominator gains another candidate with A's weight, taking A from about 88 percent to less than half. Subtracting the maximum also keeps every exponent nonpositive.

The first score is deliberately maximal here. Find the maximum explicitly for arbitrary input. To reproduce the denominator across runs record both temperature and the set of candidates left after filtering.

## Sources and further reading

- [Budgeting candidates for one beam-search step](/blog/java-ai-workshop-beam-size/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

This is a ratio between two probabilities. A probability over the full vocabulary also needs its normalizing denominator.

## A question to consider

Add ten to both scores. How much does the gap between them change, and what happens to the odds?
