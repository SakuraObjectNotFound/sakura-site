---
title: "Split retrieval fixtures by document family"
description: "Neighbouring chunks from the same manual leak information across splits. Assign the document family once so re-chunking leaves its membership intact."
pubDate: "2026-08-28"
updatedDate: "2026-12-18"
tags: ["Java", "AI", "RAG Evaluation"]
summaryZh: "同一手册的相邻切片落在训练和测试两边会使结果虚高。用稳定的文档族标识选分组，让重新切片也不会改变归属。"
firstPublished: 2026-12-12
---

A manual split into ten passages can leak familiar phrasing into evaluation if its neighbours end up in training. Assign the document to a group first and let each passage inherit that assignment.

## Java 17 · `java RagSplitByDoc.java`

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

**Output**

```text
0
1
```

A stable Java string hash feeds a non-negative remainder. Changing the fold count reshuffles assignments, so record it with the run.

## One manual, several translations, one split

A returns manual has Chinese and English editions plus an older revision. Each generates ten questions. A filename gives every file a stable fold while allowing translations of training questions to appear in evaluation.

[Code and expected output](/downloads/sakura-java-labs-20261215.zip) · Add the following lines at the end of `main`.

```java
var files = List.of("guide-a","guide-b","guide-c");
var byFile = new TreeSet<Integer>();
var byFamily = new TreeSet<Integer>();
for (String file : files) {
    byFile.add(fold(file, 5));
    byFamily.add(fold("returns", 5));
}
System.out.println(byFile.size());
System.out.println(byFamily.size());
```

**Additional output**

```text
3
1
```

The three filenames land in three folds. A shared family key puts them in one. Hashing can keep identical keys together, while the manifest supplies the translation and revision relationships. Appending question IDs would split related examples again.

For transfer from Chinese to English, design a separate cross-language test. Report transfer on familiar material apart from generalization to previously unseen manuals.

## Dated sources

- [Screen duplicate evaluation questions with token overlap](/blog/java-rag-token-overlap/)
- 2026-08-26 · [MLCommons · End-to-End RAG Inference Benchmark](https://mlcommons.org/2026/08/endtoend-inference/)

## Reflection

Append a chunk to a document and verify its fold stays fixed. Preserve family renames and merges or the next split will drift.

## A question to consider

Should translations belong to the same document family?
