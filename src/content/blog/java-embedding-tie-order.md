---
title: "Break similarity ties deterministically"
description: "Tied results keep swapping seats between page loads. Quantisation can produce equal scores. Use a stable document ID as the secondary key so pagination and regression tests agree across runs."
pubDate: "2026-09-26"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Embeddings"]
summaryZh: "同分选手一刷新就换座，翻页的人可要眼花了。量化后相同分数并不少见。若只按分数排序，分页和回归测试可能摇摆。在分数相同时使用稳定文档编号作为第二排序键。"
---

> Series date 2026-09-26. Written and first posted on 12 December 2026.

Yesterday’s and today’s scores match, yet two articles have exchanged places. Check for a tie. A secondary key gives the replay a definite ordering to verify.

## Run the experiment

Save the example as `EmbeddingTieOrder.java` and run `java EmbeddingTieOrder.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class EmbeddingTieOrder {
  static List<String> rank(Map<String, Integer> scores) {
    return scores.keySet().stream()
        .sorted(
            Comparator.<String>comparingInt(scores::get)
                .reversed()
                .thenComparing(Comparator.naturalOrder()))
        .toList();
  }

  public static void main(String[] args) {
    var actual1 = rank(Map.of("b", 4, "a", 4));
    if (!Objects.equals(actual1, List.of("a", "b"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = rank(Map.of("a", 1, "b", 3));
    if (!Objects.equals(actual2, List.of("b", "a"))) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
[a, b]
[b, a]
```

Higher scores lead and IDs decide ties. The comparator uses integer comparison directly.

## Dated sources

- 2026-09-25 · [Spring AI 2.1.0-M1 · Release notes](https://spring.io/blog/2026/09/25/spring-ai-2-1-0-M1-available-now/)

## Reflection

Shuffle candidate insertion order several times. Stable ties remove noise when comparing two regression reports.

## A question to consider

Could modification time replace document ID as the tie-break?
