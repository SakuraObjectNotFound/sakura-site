---
draft: true
title: "Convert extracted prices to exact cents"
description: "A cent looks tiny until the ledger refuses to balance. An invoice ledger accepts integer cents in one currency. Start from the decimal string and require an exact integer after scaling. A fraction of a cent needs review."
pubDate: "2026-06-15"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Structured Output"]
summaryZh: "一分钱在模型眼里很小，账本却寸步不让。发票的下游字段只收整数分。用十进制字符串构造金额，再要求精确整数；第三位小数留给复核。示例只处理非负单币种金额。"
---

> Series date 2026-06-15. Written and first posted on 12 December 2026.

An invoice for 19.90 should produce 1,990 cents. A second amount, 0.005, falls between cents. Detect that at conversion time so the caller can apply its own rounding policy.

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
