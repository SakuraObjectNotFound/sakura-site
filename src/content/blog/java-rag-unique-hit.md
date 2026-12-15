---
title: "Measure whether a search retrieved any evidence"
description: "Ten documents came back. Can any of them testify? A support question has several equivalent manuals. When any one is sufficient, score a hit in the first k results and retain misses for a coverage review."
pubDate: "2026-08-03"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "RAG Evaluation"]
summaryZh: "检索带回十份材料，里面有一份能作证吗？工单有多份等价手册。只要前 k 条里出现一份就能回答时，用命中标记来评估；保存没命中的问题以便检查索引覆盖率。"
---

> Series date 2026-08-03. Written and first posted on 12 December 2026.

When the evidence ranks second, a cut-off of one and a cut-off of two give the same question different outcomes. Put the retrieval depth beside the score and keep the evidence ID for replay.

## Run the experiment

Save the example as `RagUniqueHit.java` and run `java RagUniqueHit.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class RagUniqueHit {
  static boolean hit(List<String> ranked, Set<String> gold, int k) {
    return ranked.stream().limit(k).anyMatch(gold::contains);
  }

  public static void main(String[] args) {
    var actual1 = hit(List.of("a", "b"), Set.of("b"), 1);
    if (!Objects.equals(actual1, false)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = hit(List.of("a", "b"), Set.of("b"), 2);
    if (!Objects.equals(actual2, true)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
false
true
```

The same b lies outside rank one but within rank two. A report needs the retrieval depth alongside the hit rate.

## Dated sources

- 2026-08-01 · [RAG Repo · Evaluating your RAG system](https://rag-repo.org/blog/evaluating-your-rag-system/)

## Reflection

Move the relevant manual from first to third. Compare k=1 with k=3. The two budgets imply different acceptance criteria.

## A question to consider

Is one relevant hit sufficient for a question requiring two different sources?
