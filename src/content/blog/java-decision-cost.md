---
title: "Compare decision thresholds by error cost"
description: "Two wrong decisions can have very different price tags. An incorrect approval may cost as much as five mistaken refusals. Count the two errors on the same labelled set and weight them with an agreed cost model."
pubDate: "2026-11-18"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Decision Models"]
summaryZh: "放错一个和拦错一个，代价可能差好几个零。错误放行一次昂贵请求可能抵得上五次误拒。在同一标注集上把两种错误分别计数，乘以事先约定的成本，再比较候选阈值。"
---

> Series date 2026-11-18. Written and first posted on 12 December 2026.

An approval report says the second threshold made more mistakes. Split those mistakes into approvals that should have been declined and declines that should have passed. Put the agreed cost beside each tally before choosing a threshold.

## Run the experiment

Save the example as `DecisionCost.java` and run `java DecisionCost.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class DecisionCost {
  static long cost(int falseAccept, int falseReject) {
    if (falseAccept < 0 || falseReject < 0) throw new IllegalArgumentException();
    return 5L * falseAccept + falseReject;
  }

  public static void main(String[] args) {
    var actual1 = cost(1, 2);
    if (!Objects.equals(actual1, 7L)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = cost(0, 5);
    if (!Objects.equals(actual2, 5L)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
7
5
```

One false acceptance and two false refusals cost seven units. Five mistaken refusals cost five despite the larger error count.

## Dated sources

- 2026-11-09 · [Spring AI 2.1.0-RC2](https://spring.io/blog/2026/11/09/spring-ai-2-1-0-RC2-available-now/)

## Reflection

Double the cost of a mistaken approval and choose again. Publish raw error counts alongside weighted cost so readers can reprice the decision.

## A question to consider

How should the evaluation table handle customer-specific error costs?
