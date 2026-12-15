---
title: "Escalate high-impact model decisions"
description: "Some decisions need a second chair at the table. Refund risk changes with transaction size. Read the amount from the trusted ledger and send large cases for two reviews. Resolve missing amounts before this step."
pubDate: "2026-11-30"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Decision Models"]
summaryZh: "贵重决定配两把椅子，先看看谁得再请一位同事。退款建议的错误成本随金额变化。让策略读取系统中的可信金额，超过业务上限时进入双人复核；缺失金额在进入此步骤之前就要补录。"
---

> Series date 2026-11-30. Written and first posted on 12 December 2026.

Two refund requests receive the same recommendation. One amount is small; the other requires two signatures. Read the amount from the order system before consulting the model’s uncertainty flag.

## Run the experiment

Save the example as `DecisionEscalation.java` and run `java DecisionEscalation.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class DecisionEscalation {
  static String queue(long cents, boolean uncertain) {
    if (cents < 0) throw new IllegalArgumentException();
    if (cents >= 100000) return "two-reviewers";
    return uncertain ? "review" : "standard";
  }

  public static void main(String[] args) {
    var actual1 = queue(100000, false);
    if (!Objects.equals(actual1, "two-reviewers")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = queue(99999, true);
    if (!Objects.equals(actual2, "review")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
two-reviewers
review
```

Amount takes precedence. An uncertain case below the high-impact boundary goes to ordinary review.

## One cent on either side of the threshold

A teammate wants to check uncertainty first because that reads more naturally. Move the amount to the threshold, flip the uncertainty flag and see which tickets would change queues under that edit.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
for (long amount : new long[]{99999, 100000, 100001}) {
    for (boolean unsure : new boolean[]{false, true}) {
        String current = queue(amount, unsure);
        String reordered = unsure ? "review" : queue(amount, false);
        if (!current.equals(reordered)) {
            System.out.println(amount + " " + current + " " + reordered);
        }
    }
}
```

**Additional output**

```text
100000 two-reviewers review
100001 two-reviewers review
```

Exactly two of the six combinations change. Both meet the amount condition and the uncertainty condition. Returning early for uncertainty sends a two-reviewer case to ordinary review, including the exact threshold value.

Write an independent test that enforces two reviewers at or above the threshold for either confidence state. Cross any new category with existing conditions and decide which rule takes precedence.

## Dated sources

- [Compare decision thresholds by error cost](/blog/java-decision-cost/)
- 2026-11-20 · [Spring AI 2.1.0 · Decision models and sessions](https://spring.io/blog/2026/11/20/spring-ai-2-1-0-GA-available-now/)

## Reflection

Test one cent on either side of the boundary. Version the currency with the threshold so another currency cannot silently reuse the integer.

## A question to consider

Which factors besides amount should trigger a second review?
