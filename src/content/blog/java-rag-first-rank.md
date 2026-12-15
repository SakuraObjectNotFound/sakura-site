---
title: "Locate the first useful passage in a ranking"
description: "The right passage showed up. How far down the queue? Both systems return the manual, but one places it fifth. Reciprocal rank rewards an early relevant passage and gives a miss zero credit."
pubDate: "2026-08-05"
updatedDate: 2026-12-15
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

## The first hit stays put while reading time grows

A visitor needs the opening date in A and the required ID in B. Both ranking versions put A first. Alongside the first hit, measure how far the reader must scan to collect all required evidence.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
var required = Set.of("A", "B");
for (var ids : List.of(List.of("A","B","x","y"), List.of("A","x","y","B"),
                       List.of("A","x","y","z"))) {
    int depth = 0;
    for (int j = 1; j <= ids.size(); j++) {
        if (ids.subList(0, j).containsAll(required)) { depth = j; break; }
    }
    System.out.println(reciprocal(ids, "A") + " " + depth);
}
```

**Additional output**

```text
1.0 2
1.0 4
1.0 0
```

All three reciprocal ranks equal one. Completion depth rises from two to four and then zero marks an incomplete page. Including that sentinel in an average depth would reward missing evidence with an apparently shorter read.

Report completion rate together with depth among completed cases. Repeat with a three-result display limit. The second version moves from a longer read to an incomplete answer.

## Dated sources

- [Measure whether a search retrieved any evidence](/blog/java-rag-unique-hit/)
- 2026-08-01 · [RAG Repo · Evaluating your RAG system](https://rag-repo.org/blog/evaluating-your-rag-system/)

## Reflection

Move a relevant passage down one position near the top and near the bottom. What evidence does first rank miss when an answer needs several passages?

## A question to consider

Which ranking changes affect reading cost without moving the first hit?
