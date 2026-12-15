---
title: "Estimate reviewer workload from model decisions"
description: "The model says “refer to a human.” The human checks the clock. A classifier can improve its accepted-case accuracy by deferring difficult cases. Count the work handed to reviewers alongside the automatically resolved volume."
pubDate: "2026-11-22"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Decision Models"]
summaryZh: "模型说交给人工，人工想知道今天几点能下班。模型可以通过把所有难题送审来提高通过部分的准确率。把送审数和自动处理数一起报告，并换算成当班人员要接的工单。"
---

> Series date 2026-11-22. Written and first posted on 12 December 2026.

Sending the hardest cases to reviewers can leave the automatic decision figures looking excellent. The person planning tomorrow’s shift needs another number. Count how many cases actually reached the review queue.

## Run the experiment

Save the example as `DecisionCoverage.java` and run `java DecisionCoverage.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class DecisionCoverage {
  static long workload(List<String> decisions) {
    return decisions.stream().filter("review"::equals).count();
  }

  public static void main(String[] args) {
    var actual1 = workload(List.of("review", "accept", "review"));
    if (!Objects.equals(actual1, 2L)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = workload(List.of("accept"));
    if (!Objects.equals(actual2, 0L)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
2
0
```

Each review adds one item. The count measures arrivals, leaving review minutes to be estimated separately.

## Dated sources

- 2026-11-20 · [Spring AI 2.1.0 · Decision models and sessions](https://spring.io/blog/2026/11/20/spring-ai-2-1-0-GA-available-now/)

## Reflection

Double daily traffic. An unchanged review rate now produces twice the work. Publish volumes beside rates for staffing decisions.

## A question to consider

How would you turn a review count into reviewer hours?
