---
title: "Measure precision among automatically accepted items"
description: "Operators want to know how many accepted tickets belonged there. Divide verified correct acceptances by audited acceptances and distinguish zero coverage from zero precision."
pubDate: "2026-11-21"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Decision Models"]
---

> Series date 2026-11-21. Written and first posted on 12 December 2026.

## Problem and approach

Spring AI's DecisionModel offers a typed interface for decisions with a bounded set of outcomes. Once a decision arrives, the application owns thresholds, review and measurement.

## Run the experiment

Save the example as `DecisionPrecision.java` and run `java DecisionPrecision.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class DecisionPrecision {
  static OptionalDouble precision(int tp, int fp) {
    long n = (long) tp + fp;
    return n == 0 ? OptionalDouble.empty() : OptionalDouble.of((double) tp / n);
  }

  public static void main(String[] args) {
    var actual1 = precision(3, 1);
    if (!Objects.equals(actual1, OptionalDouble.of(0.75)))
      throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = precision(0, 0);
    if (!Objects.equals(actual2, OptionalDouble.empty()))
      throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
OptionalDouble[0.75]
OptionalDouble.empty
```

Three correct acceptances out of four yield 0.75. An empty denominator stays undefined.

## Dated sources

- 2026-11-20 · [Spring AI 2.1.0 · Decision models and sessions](https://spring.io/blog/2026/11/20/spring-ai-2-1-0-GA-available-now/)

## Reflection

Auditing only disputed approvals biases the sample. The estimate depends on which accepted cases actually reach an auditor.

## A question to consider

How would you estimate overall precision from a sample of approvals?
