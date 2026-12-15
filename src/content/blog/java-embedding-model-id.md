---
title: "Keep same-width embeddings from different models apart"
description: "Two models can agree on vector length and very little else. Matching dimensions do not imply a shared embedding space. Store the versioned model ID with the index width and compare both before querying."
pubDate: "2026-09-26"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Embeddings"]
summaryZh: "两把尺子刻度一样多，量的东西可未必相同。两个模型都输出三维向量，也可能使用完全不同的空间。在索引清单里存储版本化模型标识与维度，查询时同时比对。"
---

> Series date 2026-09-26. Written and first posted on 12 December 2026.

Two models each produce three coordinates, and the database will happily accept either triple. Record which model revision encoded the index and check it against the query before interpreting a distance.

## Run the experiment

Save the example as `EmbeddingModelId.java` and run `java EmbeddingModelId.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class EmbeddingModelId {
  static boolean compatible(String model, int width) {
    return "catalog-v2".equals(model) && width == 3;
  }

  public static void main(String[] args) {
    var actual1 = compatible("catalog-v1", 3);
    if (!Objects.equals(actual1, false)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = compatible("catalog-v2", 3);
    if (!Objects.equals(actual2, true)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
false
true
```

The first row has the right width and the wrong revision. The second passes both checks and can enter scoring.

## The model name stayed the same after training

A retrained catalog model keeps its display name and three dimensions. Query serving switches before the documents are rebuilt. Check two extra fields on requests that already pass the name and width test.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
record Space(String build, String prep) {}
var stored = new Space("r17", "clean2");
for (Space query : List.of(stored, new Space("r18","clean2"),
                           new Space("r17","clean3"))) {
    boolean basic = compatible("catalog-v2", 3);
    System.out.println(basic + " " + (basic && stored.equals(query)));
}
```

**Additional output**

```text
true true
true false
true false
```

The first column admits all three requests. The second requires matching training artifacts and preprocessing, catching a weight change and a cleaning change independently. This conservative equality rule can be relaxed after testing paired retrieval results.

Write immutable revisions into the index manifest. For separate query and document encoders, store a validated pair ID. Use the same pairing for deployment and rollback to avoid a half-updated system.

## Dated sources

- [Spot a change in embedding norms](/blog/java-embedding-drift/)
- 2026-09-25 · [Spring AI 2.1.0-M1 · Release notes](https://spring.io/blog/2026/09/25/spring-ai-2-1-0-M1-available-now/)

## Reflection

Keep the model name but change its tokenizer configuration. A meaningful version identifier must capture preprocessing too.

## A question to consider

What identity should change when retraining keeps the model name?
