---
title: "Deduplicate overlapping retrieval results"
description: "One sentence joins the queue wearing three different chunk IDs. Sliding windows may return the same passage more than once. Preserve its first rank, deduplicate by stable passage ID and only then apply the limit."
pubDate: "2026-08-08"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "RAG Evaluation"]
summaryZh: "同一句话戴着三个切片编号来排队了。滑窗索引可能重复返回同一个段落。按稳定段落 ID 保留最靠前的出现，再截取预算，观察多出来的位置能否装入另一份证据。"
---

> Series date 2026-08-08. Written and first posted on 12 December 2026.

The first two search results cover the same material. Taking the top two and then removing duplicates can leave the model with just one source. A short list containing a deliberate overlap makes the order of operations observable.

## Run the experiment

Save the example as `RagDuplicateChunks.java` and run `java RagDuplicateChunks.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class RagDuplicateChunks {
  static List<String> select(List<String> ranked, int k) {
    return ranked.stream().distinct().limit(k).toList();
  }

  public static void main(String[] args) {
    var actual1 = select(List.of("a", "a", "b"), 2);
    if (!Objects.equals(actual1, List.of("a", "b"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = select(List.of(), 2);
    if (!Objects.equals(actual2, List.of())) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
[a, b]
[]
```

Taking two first would yield a twice. Deduplicating first releases the second slot for b.

## Dated sources

- 2026-08-01 · [RAG Repo · Evaluating your RAG system](https://rag-repo.org/blog/evaluating-your-rag-system/)

## Reflection

Replace an exact duplicate with a paraphrase carrying a different ID. Semantic deduplication would need its own threshold and false-removal checks.

## A question to consider

When is keeping adjacent passages more valuable than deduplicating?
