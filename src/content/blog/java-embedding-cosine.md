---
title: "Build a two-dimensional cosine scorer"
description: "Two arrows and a sheet of paper make a tiny search engine. A raw dot product favours magnitude. For small finite two-dimensional fixtures, divide by both norms. A zero vector has no direction and receives no score."
pubDate: "2026-09-12"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Embeddings"]
summaryZh: "纸上画两根箭头，今天自己当一回搜索引擎。向量长度不同时，原始点积会偏向大数值。以二维有限小数为教学样本，除以两个范数；零向量没有方向，单列为无分数。"
---

> Series date 2026-09-12. Written and first posted on 12 December 2026.

Draw the query along the horizontal axis. One candidate runs three units across and four up. That right triangle is enough to check the cosine calculation by hand, including what breaks when the candidate has zero length.

## Run the experiment

Save the example as `EmbeddingCosine.java` and run `java EmbeddingCosine.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class EmbeddingCosine {
  static OptionalDouble cosine(double x, double y) {
    double norm = Math.hypot(x, y);
    return norm == 0 ? OptionalDouble.empty() : OptionalDouble.of(x / norm);
  }

  public static void main(String[] args) {
    var actual1 = cosine(3, 4);
    if (!Objects.equals(actual1, OptionalDouble.of(0.6)))
      throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = cosine(0, 0);
    if (!Objects.equals(actual2, OptionalDouble.empty()))
      throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
OptionalDouble[0.6]
OptionalDouble.empty
```

For query (1,0), candidate (3,4) has norm five and cosine three fifths. The origin has no nonzero divisor.

## Perpendicular, opposite and directionless

The query points right. Document A points up, B points left and C arrived with both coordinates zero. If missing scores are filled with zero, which real direction can C outrank?

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
for (double[] point : new double[][]{{0,3}, {-2,0}, {0,0}, {6,8}}) {
    var score = cosine(point[0], point[1]);
    String label = score.isPresent() ? Double.toString(score.getAsDouble()) : "missing";
    System.out.println(label + " " + score.orElse(0.0));
}
```

**Additional output**

```text
0.0 0.0
-1.0 -1.0
missing 0.0
0.6 0.6
```

Up is perpendicular to right, so zero is meaningful. Left scores minus one. A zero vector has no angle. Filling its score with zero ties it with A and ranks it ahead of B. The length-ten vector illustrates why the horizontal component alone appears in the numerator.

Separate directionless candidates before ranking and trace their document IDs back to empty text or preprocessing. A zero query makes the entire comparison undefined regardless of the candidates.

## Dated sources

- [Reject non-finite vector coordinates](/blog/java-embedding-finite/)
- 2026-08-26 · [MLCommons · End-to-End RAG Inference Benchmark](https://mlcommons.org/2026/08/endtoend-inference/)

## Reflection

The query points along the positive horizontal axis, so the dot product reduces to the first coordinate. Rotate it onto the vertical axis to test direction explicitly.

## A question to consider

When should a zero vector count as a data defect?
