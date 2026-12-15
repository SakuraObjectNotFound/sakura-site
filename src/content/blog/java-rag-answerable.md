---
title: "Score abstention on unanswerable questions"
description: "Sometimes “insufficient evidence” is the answer that earns full marks. Guessing without evidence and declining an answerable question have different costs. Give each combination its own bucket before inspecting answer quality."
pubDate: "2026-08-17"
updatedDate: "2026-12-12"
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

## Dated sources

- 2026-08-01 · [RAG Repo · Evaluating your RAG system](https://rag-repo.org/blog/evaluating-your-rag-system/)

## Reflection

Insert an answerable case answered incorrectly. It belongs in content review, illustrating why response coverage and correctness need separate counts.

## A question to consider

What useful next step could a correct abstention give a user?
