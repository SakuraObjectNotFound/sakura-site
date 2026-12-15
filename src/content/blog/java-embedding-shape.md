---
title: "Validate precomputed embedding dimensions at import"
description: "Count the seats before a short vector gets through the door. A batch mixes outputs from two embedding models. Check the row width at ingestion and keep the source row number on rejection. A zero-width index is invalid."
pubDate: "2026-09-03"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Embeddings"]
summaryZh: "向量少一格，趁它还没进库就数出来。新导入的数据混用了两套向量模型。检查每行长度，把错误行带上来源行号退回；零维也属于配置错误。"
---

> Series date 2026-09-03. Written and first posted on 12 December 2026.

An import manifest promises two coordinates per row. When only one arrives, padding with zero supplies a direction the source never specified. Keep the row number so the exporter can regenerate it.

## Run the experiment

Save the example as `EmbeddingShape.java` and run `java EmbeddingShape.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class EmbeddingShape {
  static boolean shape(double[] row, int expected) {
    return expected > 0 && row.length == expected;
  }

  public static void main(String[] args) {
    var actual1 = shape(new double[] {1, 2}, 2);
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = shape(new double[] {1}, 2);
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

Two coordinates match the manifest. Padding the one-coordinate row would fabricate a missing observation.

## Quarantine malformed rows without losing their IDs

An import mixes an empty row, an old two-dimensional vector and a correctly sized row with an invalid value. Width should be three. Renumbering after filtering would point the repair team to the wrong source lines.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
double[][] file = {{1,2,3}, {}, {4,5}, {6,7,Double.NaN}, {8,9,0}};
for (int j = 0; j < file.length; j++) {
    double[] row = file[j];
    String status = !shape(row, 3) ? "width=" + row.length
        : Arrays.stream(row).allMatch(Double::isFinite) ? "ok" : "value";
    System.out.println((j + 1) + " " + status);
}
```

**Additional output**

```text
1 ok
2 width=0
3 width=2
4 value
5 ok
```

Rows two and three stop at shape validation. Row four has the right width and needs a value check. The explicit zero at the end of row five is legitimate. Padding row three with zero would erase the distinction between absent and observed coordinates.

For independent documents, load valid rows and keep a quarantine manifest. For an all-or-nothing snapshot, build a staging index and switch only after repairing the rows and checking coverage.

## Dated sources

- [Reject non-finite vector coordinates](/blog/java-embedding-finite/)
- 2026-08-26 · [MLCommons · End-to-End RAG Inference Benchmark](https://mlcommons.org/2026/08/endtoend-inference/)

## Reflection

Mix the wrong width into the third row. Row isolation saves the first two rows, provided the commit log identifies exactly which rows were written.

## A question to consider

Should a mixed-width batch be rejected or should defective rows be isolated?
