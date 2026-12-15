---
title: "Tracing a contribution to reciprocal-rank fusion"
description: "Two rankings disagree. Follow each vote into the final score. Two retrievers return scores on different scales. Fix the fusion constant at 60 and inspect the contribution from a single rank."
pubDate: 2026-03-29
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "AI Engineering"]
featured: false
draft: false
summaryZh: "两个榜单各有脾气，融合后的分数听谁的？两条检索路径的原始分数不可直接比较。这个练习固定融合常数 60，单独查看每个名次的贡献。"
---

Archive date 2026-03-29. First published on 2026-12-12.

Two retrievers return scores on different scales. Fix the fusion constant at 60 and inspect the contribution from a single rank.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
import java.util.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1","5","40"}) {
            System.out.println(String.format(Locale.ROOT,"%.5f",1.0/(60+Integer.parseInt(s))));
        }
    }
}
```

## Check the output

```text
0.01639
0.01538
0.01000
```

## One win against two second places

A leads the lexical ranking with B second. Vector search also puts B second and misses A entirely. Move the fusion constant from 60 to zero, then see what happens if a copy of the lexical ranking slips into the input.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
for (int k : new int[]{60, 0}) {
    double a = 1.0 / (k + 1);
    double b = 1.0 / (k + 2);
    System.out.printf(Locale.ROOT, "%.5f %.5f%n", a, 2 * b);
    System.out.printf(Locale.ROOT, "%.5f %.5f%n", 2 * a, 3 * b);
}
```

**Additional output**

```text
0.01639 0.03226
0.03279 0.04839
1.00000 1.00000
2.00000 1.50000
```

With a constant of 60 the difference between first and second is small. Another appearance gives B a clear lead. At zero the original rankings produce a tie, and duplicating the lexical ranking makes A win. Copying a ranking silently increases its weight.

Log the rank and contribution per document and channel. Give missing hits zero contribution, count a document once within each list and define the tie breaker explicitly.

## Sources and further reading

- [Break similarity ties deterministically](/blog/java-embedding-tie-order/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Computing the effective batch with gradient accumulation](/blog/java-ai-workshop-microbatch/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

Sum contributions across lists by stable document ID. The ranks here start at one.

## A question to consider

One document ranks second on two lists. Another ranks first on just one. Which wins with the constant used here?
