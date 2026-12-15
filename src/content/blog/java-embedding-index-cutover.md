---
title: "Check document coverage before switching vector indexes"
description: "Two indexes can tie on headcount while a document goes missing. Equal row counts can conceal missing documents. Compare against a frozen manifest of IDs before running nearest-neighbour and latency checks on the replacement index."
pubDate: "2026-09-30"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Embeddings"]
summaryZh: "文档总数刚好相等，也可能一份重复、一份走失。两份索引条数相同也可能漏了不同的文档。以冻结的清单为参照，比较主键集合；覆盖检查通过后才继续评估近邻和延迟。"
---

> Series date 2026-09-30. Written and first posted on 12 December 2026.

The old and new indexes have the same number of entries. An extra draft can perfectly offset a missing published article. Use the frozen publication manifest to name the keys that disappeared before moving traffic.

## Run the experiment

Save the example as `EmbeddingIndexCutover.java` and run `java EmbeddingIndexCutover.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class EmbeddingIndexCutover {
  static Set<String> absent(Set<String> manifest, Set<String> loaded) {
    var missing = new TreeSet<>(manifest);
    missing.removeAll(loaded);
    return missing;
  }

  public static void main(String[] args) {
    var actual1 = absent(Set.of("a", "b"), Set.of("a", "c"));
    if (!Objects.equals(actual1, Set.of("b"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = absent(Set.of("a"), Set.of("a"));
    if (!Objects.equals(actual2, Set.of())) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
[b]
[]
```

An extra c cannot cancel a missing b. Reverse the set difference for a separate report of unexpected IDs.

## Dated sources

- 2026-09-25 · [Spring AI 2.1.0-M1 · Release notes](https://spring.io/blog/2026/09/25/spring-ai-2-1-0-M1-available-now/)

## Reflection

Replace a required ID with an extra one in the candidate index. The row count stays fixed while the missing set identifies what to reload.

## A question to consider

How would you detect a revision mismatch when every ID is present?
