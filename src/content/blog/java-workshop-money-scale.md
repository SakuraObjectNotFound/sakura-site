---
title: "From an extracted invoice amount to integer cents in Java"
description: "Follow an invoice through two Java 17 checks for fractional cents, negative amounts and integer overflow."
pubDate: 2026-08-20
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "用两段 Java 17 程序区分半分、负数和整数越界，检查发票字段进入支付接口时丢失了什么。"
---

<a id="case-java-extract-cents"></a>

## Who decides what to do with half a cent?

An invoice for 19.90 should produce 1,990 cents. A second amount, 0.005, falls between cents. Detect that at conversion time so the caller can apply its own rounding policy.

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

```text
1990
review
```

Moving the decimal point gives 1990 in the first case and half a cent in the second. Only the former converts exactly.

Assume the field has passed syntax and length checks. `BigDecimal` also accepts exponents and a null input would throw a NullPointerException. The invoice path flags negatives for review. Reversals need their own policy. Storing approved amounts in a 32-bit column adds a separate range check.

## How many cents fit in the settlement column?
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
import java.math.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"0.10","12.00","1.25"}) {
            System.out.println(new BigDecimal(s).movePointRight(2).intValueExact());
        }
    }
}
```

## Check the output

```text
10
1200
125
```

## The decimal places pass and the field still fails

The endpoint accepts integer cents. I included the largest amount that fits a positive signed 32-bit field and then added one cent. Two failures that look identical at first need different responses.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
for (String s : new String[]{"1.250", "1.255", "21474836.47", "21474836.48"}) {
    var cents = new BigDecimal(s).movePointRight(2);
    if (cents.stripTrailingZeros().scale() > 0) {
        System.out.println("fractional cent");
        continue;
    }
    try { System.out.println(cents.intValueExact()); }
    catch (ArithmeticException e) { System.out.println("outside int"); }
}
```

**Additional output**

```text
125
fractional cent
2147483647
outside int
```

The extra digit of 1.250 contributes zero. Scaling 1.255 produces 125.5, which requires an explicit fractional-cent policy. The final amount is exact and needs a wider field. A truncating conversion could hide both failures.

I also test a negative reversal for sign and unit preservation. A value already expressed in cents can pass every integer check after an accidental second multiplication by one hundred.

## Sources and further reading

- [Java SE 17 · BigDecimal](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/math/BigDecimal.html)
- [Checking halfway cases in decimal rounding](/blog/java-workshop-round-even/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Even a neat result of 1,990 cents sends me back to the invoice. If the extractor read “1,990 cents” as “1,990 dollars”, both programs would happily return whole numbers. The unit beside the original figure gives a reviewer a way to catch that error.

## A question to consider

A payment API accepts whole cents. Which layer should decide whether to round or reject an amount of 1.255?
