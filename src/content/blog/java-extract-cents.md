---
title: "Convert extracted prices to exact cents"
description: "An invoice ledger accepts integer cents in one currency. Start from the decimal string and require an exact integer after scaling. A fraction of a cent needs review."
pubDate: "2026-06-15"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Structured Output"]
---

> Series date 2026-06-15. Written and first posted on 12 December 2026.

## Problem and approach

Spring AI 2.0 supports mapping model output to structured types. Start after extraction and test the application rule that determines whether a value can enter storage.

## Run the experiment

Save the example as `ExtractCents.java` and run `java ExtractCents.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.math.BigDecimal;
import java.util.*;

public class ExtractCents {
  static String cents(String s) {
    try {
      var n = new BigDecimal(s);
      return n.signum() < 0 ? "review" : n.movePointRight(2).toBigIntegerExact().toString();
    } catch (IllegalArgumentException | ArithmeticException e) {
      return "review";
    }
  }

  public static void main(String[] args) {
    var actual1 = cents("19.90");
    if (!Objects.equals(actual1, "1990")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = cents("0.005");
    if (!Objects.equals(actual2, "review")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
1990
review
```

Moving the decimal point gives 1990 in the first case and half a cent in the second. Only the former converts exactly.

## Dated sources

- 2026-06-12 · [Spring AI 2.0.0 GA](https://spring.io/blog/2026/06/12/spring-ai-2-0-0-GA-available-now/)

## Reflection

Try 0.10 and 0.100. Both represent ten cents exactly. A rule about representable values and a rule about the spelling of the amount need different tests.

## A question to consider

How would you express the contract for currencies with zero or three fractional digits?
