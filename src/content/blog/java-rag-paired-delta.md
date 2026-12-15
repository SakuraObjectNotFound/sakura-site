---
title: "Compare two retrieval runs question by question"
description: "A tie on the scoreboard can hide two very different sets of misses. Two releases can have identical aggregate scores and entirely different misses. Align by question ID and inspect cases where a previous hit became a miss."
pubDate: "2026-08-31"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "RAG Evaluation"]
summaryZh: "总分打平，两版检索器却可能各错一半。平均分相同的两个版本可能答对了完全不同的题。按题号对齐，列出从命中变成漏检的样本，先复核这些回退。"
---

> Series date 2026-08-31. Written and first posted on 12 December 2026.

Two retrieval versions both hit on two questions. That total hides a lost result for a reader repeating yesterday’s search. Pair the results by question ID and hand the newly missed cases to the person reviewing the change.

## Run the experiment

Save the example as `RagPairedDelta.java` and run `java RagPairedDelta.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class RagPairedDelta {
  static List<String> losses(Set<String> oldHits, Set<String> newHits) {
    return oldHits.stream().filter(id -> !newHits.contains(id)).sorted().toList();
  }

  public static void main(String[] args) {
    var actual1 = losses(Set.of("q1", "q2"), Set.of("q2", "q3"));
    if (!Objects.equals(actual1, List.of("q1"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = losses(Set.of(), Set.of("q1"));
    if (!Objects.equals(actual2, List.of())) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
[q1]
[]
```

Subtracting new hits from old leaves lost q1. Reversing the comparison recovers gained q3.

## Dated sources

- 2026-08-26 · [MLCommons · End-to-End RAG Inference Benchmark](https://mlcommons.org/2026/08/endtoend-inference/)

## Reflection

List newly gained hits as well as losses and inspect one from each. The same net change can hide a large regression for one business segment.

## A question to consider

Which segment could an aggregate net gain conceal?
