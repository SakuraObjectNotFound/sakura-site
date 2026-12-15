---
title: "Preserve an unknown answer in boolean extraction"
description: "An illegible field deserves the right to say “unsure.” An email can omit renewal altogether. Keep a third state for missing evidence and reserve automatic renewal for an explicit affirmative answer."
pubDate: "2026-06-29"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Structured Output"]
summaryZh: "看不清的那一格，也该有资格说「不知道」。表单问“是否同意续订”，邮件可能根本没有提到续订。把未表态作为第三种状态保存，让自动续订流程只消费明确的同意。"
---

> Series date 2026-06-29. Written and first posted on 12 December 2026.

A customer explicitly declines renewal. Another email says nothing about renewal at all. A third state in the extraction result lets support distinguish an instruction to stop from a reason to ask a follow-up question.

## Run the experiment

Save the example as `UnknownBoolean.java` and run `java UnknownBoolean.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class UnknownBoolean {
  static String consent(String s) {
    return switch (s.strip().toLowerCase(Locale.ROOT)) {
      case "yes" -> "granted";
      case "no" -> "declined";
      default -> "unknown";
    };
  }

  public static void main(String[] args) {
    var actual1 = consent("no");
    if (!Objects.equals(actual1, "declined")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = consent("");
    if (!Objects.equals(actual2, "unknown")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
declined
unknown
```

A negative answer is explicit. An empty field leaves evidence missing, allowing separate follow-up and opt-out handling.

## Dated sources

- 2026-06-23 · [Spring AI · Self-Correcting Structured Output](https://spring.io/blog/2026/06/23/spring-ai-self-correcting-structured-output/)

## Reflection

Put “undecided” and “declined” in the same fixture table. Combining them in a report obscures which customers need a follow-up.

## A question to consider

Which operations require an explicit affirmative response?
