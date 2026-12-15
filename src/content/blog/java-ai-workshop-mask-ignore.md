---
title: "Counting ignored labels before reducing a loss"
description: "Some labels fill a seat without sitting the exam. A training pipeline marks unscored positions with -100. Count scored labels before interpreting the loss denominator."
pubDate: 2026-05-03
firstPublished: 2026-12-12
updatedDate: 2026-12-15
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

## Should an empty batch vote for zero loss?

Three batches contain two, zero and one valid labels. I use precomputed individual losses of one and three in the first batch and eight in the last. What should the middle batch contribute?

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
double total = 0;
int count = 0;
for (double[] values : new double[][]{{1,3},{},{8}}) {
    double sum = Arrays.stream(values).sum();
    System.out.println(values.length == 0 ? "empty" : sum / values.length);
    total += sum;
    count += values.length;
}
System.out.println(total / count);
```

**Additional output**

```text
2.0
empty
8.0
4.0
```

Averaging the two nonempty batch means gives five. Inserting a zero gives about 3.33. Equal weight per valid label gives twelve divided by three, or four. An empty batch contributes no observations and earns no vote in the denominator.

If the entire window is empty I report missing scored labels and inspect splitting and masking. For weighted examples I accumulate the appropriate sum of weights in the denominator instead.

## Sources and further reading

- [PyTorch · CrossEntropyLoss](https://docs.pytorch.org/docs/stable/generated/torch.nn.CrossEntropyLoss.html)
- [Computing the effective batch with gradient accumulation](/blog/java-ai-workshop-microbatch/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Counting non-overlapping square image patches](/blog/java-ai-workshop-patch-count/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

An entirely ignored batch has a zero denominator and needs an explicit aggregation rule.

## A question to consider

One batch has two valid labels and another has none. Which denominator should you use for their combined loss?
