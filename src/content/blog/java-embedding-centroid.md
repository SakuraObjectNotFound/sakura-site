---
title: "Represent example queries with a centroid"
description: "A group photo for queries. Where does the centroid stand? Collect examples from one model space and average each coordinate. The fixture computes the first coordinate. A mixed-intent category may put its centre between two clusters."
pubDate: "2026-09-29"
updatedDate: 2026-12-15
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

## A center far from every example

Two recurring ways of asking for help cluster near minus nine and plus nine on a line. A new question lands at zero. How convincing is its proximity to the average of the whole queue?

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
var points = List.of(-10.0, -8.0, 8.0, 10.0);
double all = centre(points);
double left = centre(points.subList(0, 2));
double right = centre(points.subList(2, 4));
for (double q : new double[]{0, 9}) {
    double nearest = Math.min(Math.abs(q - left), Math.abs(q - right));
    System.out.println(Math.abs(q - all) + " " + nearest);
}
```

**Additional output**

```text
0.0 9.0
9.0 0.0
```

The first column measures distance to the global center and the second to the nearer group center. Zero hits the global mean exactly while remaining eight units from any observation. Nine sits between two real examples yet looks remote to the single-center rule.

The groups were supplied in advance. Inspect true examples missed by one center for recurring clusters, then compare false accepts and misses on held-out queries before adding more centers.

## Dated sources

- [Build a two-dimensional cosine scorer](/blog/java-embedding-cosine/)
- 2026-09-25 · [Spring AI 2.1.0-M1 · Release notes](https://spring.io/blog/2026/09/25/spring-ai-2-1-0-M1-available-now/)

## Reflection

Average two opposite vectors. A near-zero centre is evidence that one representative vector may have erased the structure of the class.

## A question to consider

How many representatives might a multimodal category require?
