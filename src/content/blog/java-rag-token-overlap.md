---
title: "Screen duplicate evaluation questions with token overlap"
description: "These questions look related. Compare their vocabularies first. Near duplicates give one intent extra weight in an evaluation set. Use Jaccard overlap on token sets to nominate pairs for human review of meaning and negation."
pubDate: "2026-08-14"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "RAG Evaluation"]
summaryZh: "两个问题像双胞胎，先把用词摊开比一比。评测集中近似问题会让某类需求获得过高权重。先用两个已分词集合的交并比提出疑似对，再让人判断同义和否定词。"
---

> Series date 2026-08-14. Written and first posted on 12 December 2026.

Two evaluation questions both contain “fee”. Count the shared words against all distinct words in the pair. Use that ratio to select questions for inspection, where a reader can judge whether their meanings actually coincide.

## Run the experiment

Save the example as `RagTokenOverlap.java` and run `java RagTokenOverlap.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class RagTokenOverlap {
  static double overlap(Set<String> a, Set<String> b) {
    var union = new HashSet<>(a);
    union.addAll(b);
    var both = new HashSet<>(a);
    both.retainAll(b);
    return union.isEmpty() ? 0.0 : (double) both.size() / union.size();
  }

  public static void main(String[] args) {
    var actual1 = overlap(Set.of("fee"), Set.of("fee", "late"));
    if (!Objects.equals(actual1, 0.5)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = overlap(Set.of(), Set.of());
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

One shared token divided by two distinct tokens gives one half. The empty-versus-empty case is explicitly defined as zero.

## Dated sources

- 2026-08-01 · [RAG Repo · Evaluating your RAG system](https://rag-repo.org/blog/evaluating-your-rag-system/)

## Reflection

Add a negation and recompute overlap. The questions may still share most words while requiring opposite answers.

## A question to consider

What can word order change when two questions share every token?
