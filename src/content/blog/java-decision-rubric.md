---
title: "Apply an explicit rubric to an answer"
description: "“Two points off” leaves the author guessing where they went. Grade factuality, completeness and clarity separately. Make factual correctness a prerequisite, then check the softer scores against a documented threshold."
pubDate: "2026-11-28"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Decision Models"]
summaryZh: "只写一句「扣两分」，下次该改哪儿？事实、完整性与措辞可以分开打分。这个验收规则把事实正确设为硬条件，再检查两项软分；上线前要用人工样本验证规则是否过严。"
---

> Series date 2026-11-28. Written and first posted on 12 December 2026.

A refund reply reads well and covers every requested point, yet gives the wrong date. A single total score can hide that mistake. Give factual accuracy its own condition before scoring completeness and wording.

## Run the experiment

Save the example as `DecisionRubric.java` and run `java DecisionRubric.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class DecisionRubric {
  static boolean pass(boolean factual, int complete, int clear) {
    return factual && complete >= 2 && complete <= 3 && clear >= 2 && clear <= 3;
  }

  public static void main(String[] args) {
    var actual1 = pass(false, 3, 3);
    if (!Objects.equals(actual1, false)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = pass(true, 2, 3);
    if (!Objects.equals(actual2, true)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
false
true
```

A factual error fails the first fixture despite two perfect subscores. All conditions pass in the second.

## Dated sources

- 2026-11-20 · [Spring AI 2.1.0 · Decision models and sessions](https://spring.io/blog/2026/11/20/spring-ai-2-1-0-GA-available-now/)

## Reflection

Set factuality to false and give all other dimensions full marks. Which dimensions should be impossible to compensate for?

## A question to consider

How would you calibrate a rubric when reviewers disagree?
