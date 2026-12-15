---
title: "Locate the first useful passage in a ranking"
description: "The right passage showed up. How far down the queue? Both systems return the manual, but one places it fifth. Reciprocal rank rewards an early relevant passage and gives a miss zero credit."
pubDate: "2026-08-05"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "RAG Evaluation"]
summaryZh: "正确段落确实来了，可它排在第几位？两个搜索器都命中同一份指南，但一个把它排在第五。记录首个相关段落的倒数排名，缺席时贡献零分。"
---

> Series date 2026-08-05. Written and first posted on 12 December 2026.

A reader looking for the right passage has a different experience at rank two and rank ten. Record the position of the first relevant result for each question so an eventual hit still carries information about the search.

## Run the experiment

Save the example as `RagFirstRank.java` and run `java RagFirstRank.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class RagFirstRank {
  static double reciprocal(List<String> ids, String wanted) {
    int rank = ids.indexOf(wanted);
    return rank < 0 ? 0.0 : 1.0 / (rank + 1);
  }

  public static void main(String[] args) {
    var actual1 = reciprocal(List.of("a", "b"), "b");
    if (!Objects.equals(actual1, 0.5)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = reciprocal(List.of("a"), "b");
    if (!Objects.equals(actual2, 0.0)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
0.5
0.0
```

Indexes start at zero while ranks start at one. Rank two earns a half; absence earns zero.

## Dated sources

- 2026-08-01 · [RAG Repo · Evaluating your RAG system](https://rag-repo.org/blog/evaluating-your-rag-system/)

## Reflection

Move a relevant passage down one position near the top and near the bottom. What evidence does first rank miss when an answer needs several passages?

## A question to consider

Which ranking changes affect reading cost without moving the first hit?
