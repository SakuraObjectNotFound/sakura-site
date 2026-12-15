---
title: "How temperature changes the odds of two candidates"
description: "Same scores, different odds. Who touched the temperature dial? Fix a logit gap of two between two tokens. Temperature rescales that gap before exponentiation and changes their odds."
pubDate: 2026-01-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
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

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

This is a ratio between two probabilities. A probability over the full vocabulary also needs its normalizing denominator.

## A question to consider

Add ten to both scores. How much does the gap between them change, and what happens to the odds?
