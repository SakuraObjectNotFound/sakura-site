---
title: "Estimate reviewer workload from model decisions"
description: "The model says “refer to a human.” The human checks the clock. A classifier can improve its accepted-case accuracy by deferring difficult cases. Count the work handed to reviewers alongside the automatically resolved volume."
pubDate: "2026-11-22"
updatedDate: 2026-12-15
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

## Fewer tickets can still take longer

Four morning reviews take two minutes each. Only two afternoon reviews arrive, but each requires nine minutes with supporting records. Each shift has twelve reviewer minutes available. Predict the backlog before running the example.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
long backlog = 0;
for (int[] shift : new int[][]{{4,2}, {2,9}, {1,3}}) {
    long count = workload(java.util.Collections.nCopies(shift[0], "review"));
    long minutes = count * shift[1];
    backlog = Math.max(0, backlog + minutes - 12);
    System.out.println(count + " " + minutes + " " + backlog);
}
```

**Additional output**

```text
4 8 0
2 18 6
1 3 0
```

The columns show arrivals, incoming minutes and unfinished minutes. Four unused morning minutes expire. Six minutes spill into the third shift, which clears them along with three new minutes. A daily capacity of 36 exceeds demand of 29 and still permits a queue.

This estimate allows work to carry over. If each case needs uninterrupted attention from one person, keep individual durations and arrival times, simulate the schedule and inspect the oldest waiting case.

## Dated sources

- [Sample decision audits by outcome](/blog/java-decision-stratify/)
- 2026-11-20 · [Spring AI 2.1.0 · Decision models and sessions](https://spring.io/blog/2026/11/20/spring-ai-2-1-0-GA-available-now/)

## Reflection

Double daily traffic. An unchanged review rate now produces twice the work. Publish volumes beside rates for staffing decisions.

## A question to consider

How would you turn a review count into reviewer hours?
