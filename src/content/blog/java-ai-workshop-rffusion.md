---
title: "Tracing a contribution to reciprocal-rank fusion"
description: "Two rankings disagree. Follow each vote into the final score. Two retrievers return scores on different scales. Fix the fusion constant at 60 and inspect the contribution from a single rank."
pubDate: 2026-03-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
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

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Computing the effective batch with gradient accumulation](/blog/java-ai-workshop-microbatch/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

Sum contributions across lists by stable document ID. The ranks here start at one.

## A question to consider

One document ranks second on two lists. Another ranks first on just one. Which wins with the constant used here?
