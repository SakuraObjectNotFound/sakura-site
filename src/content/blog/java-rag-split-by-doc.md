---
title: "Split retrieval fixtures by document family"
description: "Keep sibling passages on the same side of the exam-room door. Neighbouring chunks from the same manual leak information across splits. Assign the document family once so re-chunking leaves its membership intact."
pubDate: "2026-08-28"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "RAG Evaluation"]
summaryZh: "同一份文档的兄弟切片，别让它们分坐考场内外。同一手册的相邻切片落在训练和测试两边会使结果虚高。用稳定的文档族标识选分组，让重新切片也不会改变归属。"
---

> Series date 2026-08-28. Written and first posted on 12 December 2026.

A manual split into ten passages can leak familiar phrasing into evaluation if its neighbours end up in training. Assign the document to a group first and let each passage inherit that assignment.

## Run the experiment

Save the example as `RagSplitByDoc.java` and run `java RagSplitByDoc.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class RagSplitByDoc {
  static int fold(String family, int count) {
    return Math.floorMod(family.hashCode(), count);
  }

  public static void main(String[] args) {
    var actual1 = fold("A", 5);
    if (!Objects.equals(actual1, 0)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = fold("B", 5);
    if (!Objects.equals(actual2, 1)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
0
1
```

A stable Java string hash feeds a non-negative remainder. Changing the fold count reshuffles assignments, so record it with the run.

## Dated sources

- 2026-08-26 · [MLCommons · End-to-End RAG Inference Benchmark](https://mlcommons.org/2026/08/endtoend-inference/)

## Reflection

Append a chunk to a document and verify its fold stays fixed. Preserve family renames and merges or the next split will drift.

## A question to consider

Should translations belong to the same document family?
