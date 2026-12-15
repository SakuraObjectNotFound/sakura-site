---
title: "Measure precision among automatically accepted items"
description: "Nothing got approved. What goes in the precision column? Operators want to know how many accepted tickets belonged there. Divide verified correct acceptances by audited acceptances and distinguish zero coverage from zero precision."
pubDate: "2026-11-21"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Decision Models"]
summaryZh: "今天一单都没放行，精确率该给自己打几分？运营人员最先看到自动放行的工单。用已核对正确的放行数除以所有已审计的放行数；无人被放行时保留未定义状态。"
---

> Series date 2026-11-21. Written and first posted on 12 December 2026.

Open four tickets the system approved automatically. A reviewer agrees with three decisions. Those four tickets form the denominator for this audit, including the one the system got wrong.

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

## How a balanced audit can understate precision

Of a thousand accepted tickets, nine hundred are routine and one hundred exceptional. A random sample of ten from each finds zero and two mistakes respectively. Can the pooled ninety percent stand in for all accepted tickets?

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
double routine = precision(10, 0).orElseThrow();
double special = precision(8, 2).orElseThrow();
double estimate = (900 * routine + 100 * special) / 1000;
System.out.println(precision(18, 2).orElseThrow());
System.out.println(estimate);
System.out.println(precision(0, 0).isPresent());
```

**Additional output**

```text
0.9
0.98
false
```

Exceptional cases make up half the sample and a tenth of traffic. Weighting by accepted volume projects 900 correct routine decisions and 80 correct exceptional ones. The resulting 98 percent is a point estimate. A perfect sample of ten still allows mistakes in the population.

Report accepted, reviewed and mistaken counts per stratum. Keep unsampled strata missing and collect more labels. To study missed approvals you also need a separate sample of rejected cases.

## Dated sources

- [Sample decision audits by outcome](/blog/java-decision-stratify/)
- 2026-11-20 · [Spring AI 2.1.0 · Decision models and sessions](https://spring.io/blog/2026/11/20/spring-ai-2-1-0-GA-available-now/)

## Reflection

Auditing only disputed approvals biases the sample. The estimate depends on which accepted cases actually reach an auditor.

## A question to consider

How would you estimate overall precision from a sample of approvals?
