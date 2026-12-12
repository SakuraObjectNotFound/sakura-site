---
title: "Rebuild the document set visible on an evaluation date"
description: "Today's manual may reveal a future policy. Apply the evaluation cutoff to snapshots first. For a versioned corpus, then take the latest eligible revision per document."
pubDate: "2026-08-29"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "RAG Evaluation"]
---

> Series date 2026-08-29. Written and first posted on 12 December 2026.

## Problem and approach

A RAG evaluation can cover data preparation, retrieval and generation. Hold the fixture fixed and measure one interpretable property at a time.

## Run the experiment

Save the example as `RagFreshness.java` and run `java RagFreshness.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.time.*;
import java.util.*;

public class RagFreshness {
  static boolean eligible(String issued, String cutoff) {
    return !LocalDate.parse(issued).isAfter(LocalDate.parse(cutoff));
  }

  public static void main(String[] args) {
    var actual1 = eligible("2026-07-01", "2026-07-01");
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = eligible("2026-07-02", "2026-07-01");
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
true
false
```

The cutoff includes its calendar day. A revision issued the next day is removed before constructing the candidate set.

## Dated sources

- 2026-08-26 · [MLCommons · End-to-End RAG Inference Benchmark](https://mlcommons.org/2026/08/endtoend-inference/)

## Reflection

Add a revision on the cutoff date. This policy includes the whole day. Multiple same-day releases need timestamps with a time zone.

## A question to consider

When should a withdrawn policy disappear from a historical replay?
