---
title: "Merge candidate IDs from separate vector shards"
description: "Every shard has a winner. Now settle the overall standings. Shards can return duplicate IDs. If their scores share a scale, keep the maximum per ID before global ranking. Calibrate incompatible scales separately."
pubDate: "2026-09-29"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Embeddings"]
summaryZh: "每个分片都选出了冠军，总榜还得再排一次。各分片可能同时返回同一篇文档。在使用相同打分规则的前提下，按 ID 取最高分，再交给统一排序；不同分数尺度需要先校准。"
---

> Series date 2026-09-29. Written and first posted on 12 December 2026.

Two shards can each return the same promising document. Merge their candidates by document ID, decide which score survives for a duplicate, and only then hand the results to the next ranking step.

## Run the experiment

Save the example as `EmbeddingShardMerge.java` and run `java EmbeddingShardMerge.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class EmbeddingShardMerge {
  static Map<String, Integer> merge(Map<String, Integer> a, Map<String, Integer> b) {
    var out = new HashMap<>(a);
    b.forEach((id, s) -> out.merge(id, s, Math::max));
    return out;
  }

  public static void main(String[] args) {
    var actual1 = merge(Map.of("x", 2), Map.of("x", 4));
    if (!Objects.equals(actual1, Map.of("x", 4))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = merge(Map.of(), Map.of("y", 1));
    if (!Objects.equals(actual2, Map.of("y", 1))) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
{x=4}
{y=1}
```

Duplicate x keeps the larger score of four. A previously unseen ID is inserted directly.

## Dated sources

- 2026-09-25 · [Spring AI 2.1.0-M1 · Release notes](https://spring.io/blog/2026/09/25/spring-ai-2-1-0-M1-available-now/)

## Reflection

Change one shard from similarity to distance. Taking a maximum now favours the wrong direction, so score orientation belongs in the contract.

## A question to consider

Which global results can disappear when shards return too few candidates?
