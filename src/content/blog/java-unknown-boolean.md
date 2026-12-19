---
title: "Preserve an unknown answer in boolean extraction"
description: "Keep a third state for missing evidence and reserve automatic renewal for an explicit affirmative answer."
pubDate: "2026-06-29"
updatedDate: "2026-12-19"
tags: ["Java", "AI", "Structured Output"]
summaryZh: "表单问“是否同意续订”，邮件可能根本没有提到续订。把未表态作为第三种状态保存，让自动续订流程只消费明确的同意。"
firstPublished: 2026-12-12
---

A customer explicitly declines renewal. Another email says nothing about renewal at all. A third state in the extraction result lets support distinguish an instruction to stop from a reason to ask a follow-up question.

## Java 17 · `java UnknownBoolean.java`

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

**Output**

```text
declined
unknown
```

A negative answer is explicit. An empty field leaves evidence missing, allowing separate follow-up and opt-out handling.

## Dated sources

- [Java 17 · Locale](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Locale.html)
- Release context · 2026-06-23 · [Spring AI · Self-Correcting Structured Output](https://spring.io/blog/2026/06/23/spring-ai-self-correcting-structured-output/)

## Reflection

Put “undecided” and “declined” in the same fixture table. Combining them in a report obscures which customers need a follow-up.

## A question to consider

Which operations require an explicit affirmative response?
