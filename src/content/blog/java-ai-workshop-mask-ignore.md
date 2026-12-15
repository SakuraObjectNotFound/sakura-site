---
title: "Counting ignored labels before reducing a loss"
description: "Some labels fill a seat without sitting the exam. A training pipeline marks unscored positions with -100. Count scored labels before interpreting the loss denominator."
pubDate: 2026-05-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI Engineering"]
featured: false
draft: false
summaryZh: "有些标签坐满了教室，却不用参加考试。训练管线用 -100 标记无需计分的位置。先数可计分标签，再解释一批损失的分母。"
---

Archive date 2026-05-03. First published on 2026-12-12.

A training pipeline marks unscored positions with -100. Count scored labels before interpreting the loss denominator.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
import java.util.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"4 -100 9","-100 -100","1 2 3"}) {
            System.out.println(Arrays.stream(s.split(" ")).filter(v -> !v.equals("-100")).count());
        }
    }
}
```

## Check the output

```text
2
0
3
```

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Counting non-overlapping square image patches](/blog/java-ai-workshop-patch-count/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

An entirely ignored batch has a zero denominator and needs an explicit aggregation rule.

## A question to consider

One batch has two valid labels and another has none. Which denominator should you use for their combined loss?
