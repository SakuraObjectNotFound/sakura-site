---
title: "Combine repeated classification votes"
description: "Three prompt variants vote on the same case. Require a strict majority and retain each prompt version so disagreement can be inspected later."
pubDate: "2026-11-15"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Decision Models"]
---

> Series date 2026-11-15. Written and first posted on 12 December 2026.

## Problem and approach

Spring AI's DecisionModel offers a typed interface for decisions with a bounded set of outcomes. Once a decision arrives, the application owns thresholds, review and measurement.

## Run the experiment

Save the example as `DecisionVotes.java` and run `java DecisionVotes.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class DecisionVotes {
  static String majority(List<String> votes) {
    for (String v : votes) if (Collections.frequency(votes, v) > votes.size() / 2) return v;
    return "review";
  }

  public static void main(String[] args) {
    var actual1 = majority(List.of("A", "A", "B"));
    if (!Objects.equals(actual1, "A")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = majority(List.of("A", "B"));
    if (!Objects.equals(actual2, "review")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
A
review
```

Two of three is a majority. One each out of two is not, regardless of encounter order.

## Dated sources

- 2026-11-09 · [Spring AI 2.1.0-RC2](https://spring.io/blog/2026/11/09/spring-ai-2-1-0-RC2-available-now/)

## Reflection

Try three nearly identical prompt variants. Correlated errors make unanimity a poor standalone estimate of accuracy.

## A question to consider

How would you review a case when model votes have correlated errors?
