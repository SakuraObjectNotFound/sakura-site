---
title: "Score abstention on unanswerable questions"
description: "Sometimes “insufficient evidence” is the answer that earns full marks. Guessing without evidence and declining an answerable question have different costs. Give each combination its own bucket before inspecting answer quality."
pubDate: "2026-08-17"
updatedDate: 2026-12-15
tags: ["Java", "AI", "RAG Evaluation"]
summaryZh: "有时候「资料不足」是全卷唯一的满分答案。在没有答案的资料里硬猜，与有证据却拒答，是两种不同的损失。先按人工标注的可回答性和系统是否回答生成四格计数。"
---

> Series date 2026-08-17. Written and first posted on 12 December 2026.

Two failed questions can require quite different repairs. On one, the evidence was present and the assistant declined to answer. On the other, it answered with no supporting passage. Record the availability of evidence alongside the response.

## Run the experiment

Save the example as `RagAnswerable.java` and run `java RagAnswerable.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class RagAnswerable {
  static String bucket(boolean answerable, boolean answered) {
    if (answerable) return answered ? "check-content" : "missed";
    return answered ? "unsupported" : "abstained";
  }

  public static void main(String[] args) {
    var actual1 = bucket(false, true);
    if (!Objects.equals(actual1, "unsupported")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = bucket(true, false);
    if (!Objects.equals(actual2, "missed")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
unsupported
missed
```

The first case answered without labelled support. The second failed to answer with evidence available. Their remediation queues differ.

## Both systems answered three times

Take five questions. The first three are answerable from the corpus and the last two lack evidence. Each version answers three and abstains twice. Break the tie in answer rate by sorting outcomes into four buckets.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
boolean[] gold = {true,true,true,false,false};
boolean[][] runs = {{true,true,true,false,false}, {true,false,false,true,true}};
for (boolean[] run : runs) {
    var counts = new TreeMap<String,Integer>();
    for (int j = 0; j < gold.length; j++) {
        counts.merge(bucket(gold[j], run[j]), 1, Integer::sum);
    }
    System.out.println(counts);
}
```

**Additional output**

```text
{abstained=2, check-content=3}
{check-content=1, missed=2, unsupported=2}
```

The first version sends three supported questions to content review. Their answers still need verification. The second misses two supported questions and makes two unsupported claims. One answer rate hides failures in opposite directions.

Write acceptance cases for abstentions too. Ask for the region when a policy depends on it. If the source itself lacks a page, tell the reader which revision is available.

## Dated sources

- [Measure whether a search retrieved any evidence](/blog/java-rag-unique-hit/)
- 2026-08-01 · [RAG Repo · Evaluating your RAG system](https://rag-repo.org/blog/evaluating-your-rag-system/)

## Reflection

Insert an answerable case answered incorrectly. It belongs in content review, illustrating why response coverage and correctness need separate counts.

## A question to consider

What useful next step could a correct abstention give a user?
