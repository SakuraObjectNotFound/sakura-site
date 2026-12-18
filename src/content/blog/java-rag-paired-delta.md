---
title: "Compare two retrieval runs question by question"
description: "Two releases can have identical aggregate scores and entirely different misses. Align by question ID and inspect cases where a previous hit became a miss."
pubDate: "2026-08-31"
updatedDate: "2026-12-18"
tags: ["Java", "AI", "RAG Evaluation"]
summaryZh: "平均分相同的两个版本可能答对了完全不同的题。按题号对齐，列出从命中变成漏检的样本，先复核这些回退。"
firstPublished: 2026-12-12
---

Two retrieval versions both hit on two questions. That total hides a lost result for a reader repeating yesterday’s search. Pair the results by question ID and hand the newly missed cases to the person reviewing the change.

## Java 17 · `java RagPairedDelta.java`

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

**Output**

```text
[q1]
[]
```

Subtracting new hits from old leaves lost q1. Reversing the comparison recovers gained q3.

## A net gain hides a whole category lost

The old version finds two refund answers and one delivery answer. The new version adds three delivery hits and loses both refund hits. On a fixed six-question set, can the net gain tell you which team needs a review?

[Code and expected output](/downloads/sakura-java-labs-20261215.zip) · Add the following lines at the end of `main`.

```java
var oldSet = Set.of("refund/1","refund/2","ship/1");
var newSet = Set.of("ship/1","ship/2","ship/3","ship/4");
var lost = losses(oldSet, newSet);
var gained = losses(newSet, oldSet);
System.out.println(gained.size() - lost.size());
System.out.println(lost);
System.out.println(gained);
```

**Additional output**

```text
1
[refund/1, refund/2]
[ship/2, ship/3, ship/4]
```

Swapping the set arguments recovers both regressions and gains. Three additions minus two losses produce a net gain of one. Refund coverage falls from two out of two to zero. The retained IDs make both failures directly replayable.

Verify identical query coverage and separate skipped runs from timeouts. For each regression find the first divergence in retrieval, reranking or evidence trimming so the right stage gets investigated.

## Dated sources

- [Measure disagreement in a shadow deployment](/blog/java-decision-shadow/)
- 2026-08-26 · [MLCommons · End-to-End RAG Inference Benchmark](https://mlcommons.org/2026/08/endtoend-inference/)

## Reflection

List newly gained hits as well as losses and inspect one from each. The same net change can hide a large regression for one business segment.

## A question to consider

Which segment could an aggregate net gain conceal?
