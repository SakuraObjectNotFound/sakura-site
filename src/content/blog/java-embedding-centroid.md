---
title: "Represent example queries with a centroid"
description: "A group photo for queries. Where does the centroid stand? Collect examples from one model space and average each coordinate. The fixture computes the first coordinate. A mixed-intent category may put its centre between two clusters."
pubDate: "2026-09-29"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Embeddings"]
summaryZh: "一群问法想合影，向量中心站在哪儿？先在同一模型空间中收集同类查询，再对每个坐标取均值。二维例子计算第一个坐标；若类别包含两种互斥意图，中心点可能落在两者之间。"
---

> Series date 2026-09-29. Written and first posted on 12 December 2026.

A single point is convenient to store for a group of example queries. Sketch the examples first. If they form two distant clusters, the average can land in a patch of the page where no query ever appeared.

## Run the experiment

Save the example as `EmbeddingCentroid.java` and run `java EmbeddingCentroid.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class EmbeddingCentroid {
  static double centre(List<Double> xs) {
    return xs.stream().mapToDouble(Double::doubleValue).average().orElseThrow();
  }

  public static void main(String[] args) {
    var actual1 = centre(List.of(0.0, 2.0, 4.0));
    if (!Objects.equals(actual1, 2.0)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = centre(List.of(-1.0, 1.0));
    if (!Objects.equals(actual2, 0.0)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
2.0
0.0
```

Three horizontal coordinates average to two. Opposite coordinates average to zero, potentially far from either original.

## Dated sources

- 2026-09-25 · [Spring AI 2.1.0-M1 · Release notes](https://spring.io/blog/2026/09/25/spring-ai-2-1-0-M1-available-now/)

## Reflection

Average two opposite vectors. A near-zero centre is evidence that one representative vector may have erased the structure of the class.

## A question to consider

How many representatives might a multimodal category require?
