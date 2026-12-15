---
title: "Reject non-finite vector coordinates"
description: "NaN just entered the race. Good luck declaring a winner. One NaN can invalidate a dot product. Inspect coordinates immediately after decoding and retain row and coordinate positions in diagnostics."
pubDate: "2026-09-07"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Embeddings"]
summaryZh: "NaN 一来，排行榜连冠军都不好意思宣布。一个 NaN 就能让后续的点积失去意义。反序列化后立即检查每个坐标，在日志里记录行号和坐标位置，便于追踪生成批次。"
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

## The first bad coordinate hides the next

Three of four vectors contain errors. The importer logs only the first bad index per row. Before using log frequency to pick a column to investigate, compare those counts with a complete scan.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
double inf = Double.POSITIVE_INFINITY, nan = Double.NaN;
double[][] rows = {{nan,1,inf}, {nan,2,nan}, {0,3,-inf}, {1,2,3}};
int[] first = new int[3], every = new int[3];
for (double[] row : rows) {
    int bad = badCoordinate(row);
    if (bad >= 0) first[bad]++;
    for (int j = 0; j < row.length; j++) {
        if (!Double.isFinite(row[j])) every[j]++;
    }
}
System.out.println(Arrays.toString(first));
System.out.println(Arrays.toString(every));
```

**Additional output**

```text
[2, 0, 1]
[2, 0, 3]
```

First failures make column zero look dominant. A full scan reveals that column two fails in every bad row, twice hidden behind earlier failures. The counters measure where validation stopped and which coordinates were affected respectively.

Reject a bad row early in the live path. Run a full scan on quarantined samples and compare values around column mapping, division and normalization to locate the first invalid transformation.

## Dated sources

- [Validate precomputed embedding dimensions at import](/blog/java-embedding-shape/)
- 2026-08-26 · [MLCommons · End-to-End RAG Inference Benchmark](https://mlcommons.org/2026/08/endtoend-inference/)

## Reflection

Inject positive infinity as well. Substituting zero changes neighbour relationships. Retain the row number and trace the original calculation.

## A question to consider

Which upstream step would you inspect if the same coordinate always failed?
