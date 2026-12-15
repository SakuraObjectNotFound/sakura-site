---
title: "Apply an explicit rubric to an answer"
description: "“Two points off” leaves the author guessing where they went. Grade factuality, completeness and clarity separately. Make factual correctness a prerequisite, then check the softer scores against a documented threshold."
pubDate: "2026-11-28"
updatedDate: 2026-12-15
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

## Equal totals, opposite verdicts

Review two answers about updating an address. One elegantly names the settings page. The other covers navigation, saving and when the change takes effect in a long sentence. Both are accurate and each earns four points across two dimensions.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
record Grade(boolean fact, int coverage, int clarity) {}
for (Grade g : List.of(new Grade(true,1,3), new Grade(true,2,2),
                       new Grade(false,3,3), new Grade(true,4,3))) {
    boolean ok = pass(g.fact(), g.coverage(), g.clarity());
    System.out.println((g.coverage() + g.clarity()) + " " + ok);
}
```

**Additional output**

```text
4 false
4 true
6 false
7 false
```

Clarity cannot supply the missing steps in the first answer. The second clears both thresholds. A factual error sinks the six-point answer. Seven exceeds the scale and should go back to grading. The total obscures the reason for each failure.

Have two reviewers independently grade the same examples and examine splits between one and two. Add observable criteria such as whether the answer states when saving takes effect, then grade again.

## Dated sources

- [Escalate high-impact model decisions](/blog/java-decision-escalation/)
- 2026-11-20 · [Spring AI 2.1.0 · Decision models and sessions](https://spring.io/blog/2026/11/20/spring-ai-2-1-0-GA-available-now/)

## Reflection

Set factuality to false and give all other dimensions full marks. Which dimensions should be impossible to compensate for?

## A question to consider

How would you calibrate a rubric when reviewers disagree?
