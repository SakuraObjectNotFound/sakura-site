---
title: "Spot a change in embedding norms"
description: "The vectors just had a group growth spurt. Check the import. An index expects unit-length rows. A change in the norm distribution can reveal a missing normalisation step. Sample retrieval quality alongside this diagnostic."
pubDate: "2026-09-27"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Embeddings"]
summaryZh: "一批向量忽然集体长高，先翻翻导入记录。基线导入使用了单位向量。升级后若大量范数偏离 1，应检查归一化步骤；把这个指标当线索，同时抽样比较检索质量。"
---

> Series date 2026-09-27. Written and first posted on 12 December 2026.

Draw two arrows pointing the same way, one a unit long and one five times longer. A pipeline that promises unit vectors has changed something important even if a direction-based comparison still agrees.

## Run the experiment

Save the example as `EmbeddingDrift.java` and run `java EmbeddingDrift.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class EmbeddingDrift {
  static boolean nearUnit(double x, double y, double tolerance) {
    return Math.abs(Math.hypot(x, y) - 1.0) <= tolerance;
  }

  public static void main(String[] args) {
    var actual1 = nearUnit(0.6, 0.8, 0.001);
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = nearUnit(3, 4, 0.001);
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

Both fixtures point in the same direction. Their norms are one and five, isolating magnitude as the property under test.

## An axis swap that passes the length check

An import change swaps two columns. Every sampled length passes, yet a fixed query for east now finds the northern landmark. Recreate the failure using two points on the coordinate axes.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
double[][] landmarks = {{1,0}, {0,1}};
for (double[] v : landmarks) {
    double x = v[0], y = v[1];
    System.out.println(nearUnit(y, x, 0.001) + " " + x + " " + y);
}
System.out.println(nearUnit(0.8, 0.8, 0.001));
```

**Additional output**

```text
true 1.0 0.0
true 0.0 1.0
false
```

Swapping coordinates preserves the sum of squares. With a fixed query of (1, 0), dot products change from the original x to the original y. The last two columns reverse the order. A deliberately stretched control shows that the length check still works.

Keep fixed queries and expected first hits for every import. Replay query and document pipelines independently. Swapping both sides together preserves their dot products and can hide the change in an end-to-end comparison.

## Dated sources

- [Keep same-width embeddings from different models apart](/blog/java-embedding-model-id/)
- 2026-09-25 · [Spring AI 2.1.0-M1 · Release notes](https://spring.io/blog/2026/09/25/spring-ai-2-1-0-M1-available-now/)

## Reflection

Count rows inside and outside the normal band. An isolated outlier and an entire shifted batch call for different investigations.

## A question to consider

Which evaluation could reveal a model mismatch even when every norm looks right?
