---
title: "Screen duplicate evaluation questions with token overlap"
description: "These questions look related. Compare their vocabularies first. Near duplicates give one intent extra weight in an evaluation set. Use Jaccard overlap on token sets to nominate pairs for human review of meaning and negation."
pubDate: "2026-08-14"
updatedDate: 2026-12-15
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

## Swapping sender and recipient leaves the same tokens

Compare “A sends to B” with “B sends to A” and a paraphrase using “ships to”. Run token overlap as a candidate filter, then compare the ordered sender and recipient.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
var base = List.of("A","sends","B");
for (var row : List.of(List.of("B","sends","A"), List.of("A","ships","B"))) {
    double similarity = overlap(new HashSet<>(base), new HashSet<>(row));
    boolean roles = base.get(0).equals(row.get(0)) && base.get(2).equals(row.get(2));
    System.out.println(similarity + " " + roles);
}
```

**Additional output**

```text
1.0 false
0.5 true
```

The reversal receives a perfect score despite swapping roles. The paraphrase preserves direction but shares two of four distinct words and scores half. Merging directly at a threshold of 0.8 would make the wrong call on both examples.

Use high overlap to queue checks of roles, negation and quantities. Fixed positions work for these triples alone. Preserve both original questions when direction is ambiguous in natural sentences.

## Dated sources

- [Split retrieval fixtures by document family](/blog/java-rag-split-by-doc/)
- 2026-08-01 · [RAG Repo · Evaluating your RAG system](https://rag-repo.org/blog/evaluating-your-rag-system/)

## Reflection

Add a negation and recompute overlap. The questions may still share most words while requiring opposite answers.

## A question to consider

What can word order change when two questions share every token?
