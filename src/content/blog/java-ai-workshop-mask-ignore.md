---
title: "Counting ignored labels before reducing a loss"
description: "A training pipeline marks unscored positions with -100. Count scored labels before interpreting the loss denominator."
pubDate: 2026-05-03
firstPublished: 2026-12-12
updatedDate: "2026-12-19"
tags: ["Java", "AI Engineering"]
featured: false
draft: false
summaryZh: "训练管线用 -100 标记无需计分的位置。先数可计分标签，再解释一批损失的分母。"
---

Ignore two of three labels and give the remaining one a loss of 0.6. The mean over valid positions has a denominator of one.

## Java 17 · `java Demo.java`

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

**Output**

```text
2
0
3
```

## Should an empty batch vote for zero loss?

Three batches contain two, zero and one valid labels. I use precomputed individual losses of one and three in the first batch and eight in the last. What should the middle batch contribute?

[Code and expected output](/downloads/sakura-java-labs-20261215.zip) · Add the following lines at the end of `main`.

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

- [PyTorch 2.10 · CrossEntropyLoss](https://docs.pytorch.org/docs/2.10/generated/torch.nn.CrossEntropyLoss.html)
- [Computing the effective batch with gradient accumulation](/blog/java-ai-workshop-microbatch/)
- [Java 17 · Arrays.stream](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Arrays.html)
- [Counting non-overlapping square image patches](/blog/java-ai-workshop-patch-count/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

An entirely ignored batch has a zero denominator and needs an explicit aggregation rule.

## A question to consider

One batch has two valid labels and another has none. Which denominator should you use for their combined loss?
