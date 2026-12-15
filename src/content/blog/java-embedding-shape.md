---
title: "Validate precomputed embedding dimensions at import"
description: "Count the seats before a short vector gets through the door. A batch mixes outputs from two embedding models. Check the row width at ingestion and keep the source row number on rejection. A zero-width index is invalid."
pubDate: "2026-09-03"
updatedDate: "2026-12-12"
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

## Dated sources

- 2026-08-26 · [MLCommons · End-to-End RAG Inference Benchmark](https://mlcommons.org/2026/08/endtoend-inference/)

## Reflection

Mix the wrong width into the third row. Row isolation saves the first two rows, provided the commit log identifies exactly which rows were written.

## A question to consider

Should a mixed-width batch be rejected or should defective rows be isolated?
