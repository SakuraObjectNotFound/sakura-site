---
title: "Break similarity ties deterministically"
description: "Tied results keep swapping seats between page loads. Quantisation can produce equal scores. Use a stable document ID as the secondary key so pagination and regression tests agree across runs."
pubDate: "2026-09-26"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Embeddings"]
summaryZh: "同分选手一刷新就换座，翻页的人可要眼花了。量化后相同分数并不少见。若只按分数排序，分页和回归测试可能摇摆。在分数相同时使用稳定文档编号作为第二排序键。"
---

> Series date 2026-09-26. Written and first posted on 12 December 2026.

Yesterday’s and today’s scores match, yet two articles have exchanged places. Check for a tie. A secondary key gives the replay a definite ordering to verify.

## Run the experiment

Save the example as `EmbeddingTieOrder.java` and run `java EmbeddingTieOrder.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class EmbeddingTieOrder {
  static List<String> rank(Map<String, Integer> scores) {
    return scores.keySet().stream()
        .sorted(
            Comparator.<String>comparingInt(scores::get)
                .reversed()
                .thenComparing(Comparator.naturalOrder()))
        .toList();
  }

  public static void main(String[] args) {
    var actual1 = rank(Map.of("b", 4, "a", 4));
    if (!Objects.equals(actual1, List.of("a", "b"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = rank(Map.of("a", 1, "b", 3));
    if (!Objects.equals(actual2, List.of("b", "a"))) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
[a, b]
[b, a]
```

Higher scores lead and IDs decide ties. The comparator uses integer comparison directly.

## A tied result appears on both pages

Three documents score nine and a page holds two results. After page one, another tied document with an earlier ID arrives. An unchanged sorting rule can still leave a familiar face on page two.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
var first = rank(Map.of("b",9, "c",9, "d",9));
var later = rank(Map.of("a",9, "b",9, "c",9, "d",9));
System.out.println(first.subList(0, 2));
System.out.println(later.subList(2, 4));
String cursor = first.get(1);
System.out.println(later.stream().filter(k -> k.compareTo(cursor) > 0).toList());
```

**Additional output**

```text
[b, c]
[c, d]
[d]
```

Inserting a moves c from second to third. Skipping two entries repeats c. Continuing after c yields d and also leaves the newly inserted a out of this pass. Whether that is acceptable depends on the reader's expectation of a snapshot or a live feed.

An ID alone works here because all scores tie. Across score bands keep both score and unique ID in the cursor, advancing by descending score and ascending ID. Bind a snapshot when existing scores can change.

## Dated sources

- [Return a continuation cursor from a listing tool](/blog/java-tool-pagination/)
- 2026-09-25 · [Spring AI 2.1.0-M1 · Release notes](https://spring.io/blog/2026/09/25/spring-ai-2-1-0-M1-available-now/)

## Reflection

Shuffle candidate insertion order several times. Stable ties remove noise when comparing two regression reports.

## A question to consider

Could modification time replace document ID as the tie-break?
