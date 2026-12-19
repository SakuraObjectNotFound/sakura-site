---
title: "Validate dates extracted from appointment emails"
description: "Which one gets a circle? A booking needs a real calendar date. Parse the agreed ISO representation and retain rejected text on the ticket so an operator can resolve it."
pubDate: "2026-06-18"
updatedDate: "2026-12-19"
tags: ["Java", "AI", "Structured Output"]
summaryZh: "正则能检查外形，日历才能检查闰年。约定接口只接收 ISO 日期，把无效文本留在原始工单中，避免替用户猜一个新日期。"
firstPublished: 2026-12-12
---

A date extracted from a booking email is about to enter a calendar. A convincing year-month-day shape is only the first check. Run one real date and one date beyond the end of its month through the same parser.

## Java 17 · `java IsoDates.java`

```java
import java.time.*;
import java.util.*;

public class IsoDates {
  static boolean date(String s) {
    try {
      LocalDate.parse(s);
      return true;
    } catch (DateTimeException e) {
      return false;
    }
  }

  public static void main(String[] args) {
    var actual1 = date("2024-02-29");
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = date("2026-02-29");
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

**Output**

```text
true
false
```

Parsing checks the combination of year, month and day. The second input fails calendar validation before a date object exists.

## Dated sources

- [Java 17 · LocalDate](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/time/LocalDate.html)
- Release context · 2026-06-12 · [Spring AI 2.0.0 GA](https://spring.io/blog/2026/06/12/spring-ai-2-0-0-GA-available-now/)

## Reflection

Try a phrase like “next Wednesday”. Accepting it requires a reference date and time zone, both of which belong in the extraction record.

## A question to consider

Who gets to interpret the month in 03/04 when locales differ?
