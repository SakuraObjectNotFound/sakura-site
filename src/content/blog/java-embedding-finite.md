---
title: "Reject non-finite vector coordinates"
description: "One NaN can invalidate a dot product. Inspect coordinates immediately after decoding and retain row and coordinate positions in diagnostics."
pubDate: "2026-09-07"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Embeddings"]
---

> Series date 2026-09-07. Written and first posted on 12 December 2026.

Halfway through an import, the second coordinate on one row is NaN. At the input boundary the row and coordinate still have names. Preserve them in the error report while the bad value is easy to locate.

## Run the experiment

Save the example as `EmbeddingFinite.java` and run `java EmbeddingFinite.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class EmbeddingFinite {
  static int badCoordinate(double[] v) {
    for (int i = 0; i < v.length; i++) if (!Double.isFinite(v[i])) return i;
    return -1;
  }

  public static void main(String[] args) {
    var actual1 = badCoordinate(new double[] {0, Double.NaN});
    if (!Objects.equals(actual1, 1)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = badCoordinate(new double[] {0, -1});
    if (!Objects.equals(actual2, -1)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
1
-1
```

Scan left to right. NaN returns index one; a clean row returns minus one, ready for the import report.

## Dated sources

- 2026-08-26 · [MLCommons · End-to-End RAG Inference Benchmark](https://mlcommons.org/2026/08/endtoend-inference/)

## Reflection

Inject positive infinity as well. Substituting zero changes neighbour relationships. Retain the row number and trace the original calculation.

## A question to consider

Which upstream step would you inspect if the same coordinate always failed?
