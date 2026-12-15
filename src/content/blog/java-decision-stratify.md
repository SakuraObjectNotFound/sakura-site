---
title: "Sample decision audits by outcome"
description: "Save a seat in the audit for the label that rarely shows up. A random handful can miss minority outcomes. Cap the number drawn per category from a shuffled stream, then restore population weights for overall metrics."
pubDate: "2026-11-25"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Decision Models"]
summaryZh: "稀有标签不常露面，抽查时得给它留个座。随机抽十张工单可能全是多数类。对已经洗牌的序列按类别限额抽取；如果用这些样本估算整体指标，还要恢复各类的真实权重。"
---

> Series date 2026-11-25. Written and first posted on 12 December 2026.

If billing dominates the queue, a handful of random tickets may contain no shipping cases at all. Reserve review places by category, work through a shuffled list, and keep the original category counts for any later estimate of overall performance.

## Run the experiment

Save the example as `DecisionStratify.java` and run `java DecisionStratify.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class DecisionStratify {
  static List<String> sample(List<String> stream, int perClass) {
    var counts = new HashMap<String, Integer>();
    return stream.stream().filter(k -> counts.merge(k, 1, Integer::sum) <= perClass).toList();
  }

  public static void main(String[] args) {
    var actual1 = sample(List.of("A", "A", "B"), 1);
    if (!Objects.equals(actual1, List.of("A", "B"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = sample(List.of("A", "B"), 0);
    if (!Objects.equals(actual2, List.of())) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
[A, B]
[]
```

A's second occurrence exceeds its cap while B still has room. A cap of zero selects nothing.

## A morning sample misses an afternoon failure

Morning and afternoon each have four tickets in the same category order. A release lands at noon and every afternoon decision deserves scrutiny. Can a report that stores class totals tell whether the sample crossed the release?

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
var am = List.of("yes","no","yes","no");
var day = new ArrayList<>(am);
day.addAll(am);
System.out.println(sample(day, 2));
System.out.println(sample(am, 2));
for (int start : new int[]{0, 4}) {
    System.out.println(start + " " + sample(day.subList(start, start + 4), 1));
}
```

**Additional output**

```text
[yes, no, yes, no]
[yes, no, yes, no]
0 [yes, no]
4 [yes, no]
```

Input order fills both quotas in the first four rows. Removing the afternoon changes nothing in the first report. Taking one case per class in each half day uses the same four reviews and covers both releases.

To estimate an error rate, randomize within each stratum and retain ticket IDs, seed and population sizes. Splitting by time gives coverage but still favors early arrivals within each window.

## Dated sources

- [Measure precision among automatically accepted items](/blog/java-decision-precision/)
- 2026-11-20 · [Spring AI 2.1.0 · Decision models and sessions](https://spring.io/blog/2026/11/20/spring-ai-2-1-0-GA-available-now/)

## Reflection

Keep the actual count when a stratum is too small. Duplicating rare cases to fill a report distorts the audit trail.

## A question to consider

How would you compare weeks with different sampling fractions?
