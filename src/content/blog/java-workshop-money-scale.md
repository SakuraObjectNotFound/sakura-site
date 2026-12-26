---
title: "From an extracted invoice amount to integer cents in Java"
description: "Follow an invoice through two Java 17 checks for fractional cents, negative amounts and integer overflow."
pubDate: 2026-08-20
firstPublished: 2026-12-12
updatedDate: "2026-12-26"
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "用两段 Java 17 程序区分半分、负数和整数越界，检查发票字段进入支付接口时丢失了什么。"
---

<a id="case-java-extract-cents"></a>

## Who decides what to do with half a cent?

The invoices here are in yuan. One yuan is 100 fen, so 19.90 yuan should produce 1,990 fen. The examples call these minor units “cents”. A second amount, 0.005 yuan, comes to half a fen. Detect that at conversion time so the caller can apply its own rounding policy.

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

Add this block just before the end of `main` in `Demo` from the previous section. Run the file again. Only the four new lines are listed below. For more exercises, [download the Java lab collection (ZIP)](/downloads/sakura-java-labs-20261215.zip)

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

**Lines 4–7 of the full output**

```text
125
fractional cent
2147483647
outside int
```

The first two lines check for fractions. Scaling `1.250` yuan gives 125.0 cents. Drop the trailing zero and the value fits an integer column. Scaling `1.255` gives 125.5 cents. That half cent needs a decision, so the program prints `fractional cent` and skips the conversion.

The next two lines check range. At `21474836.47` yuan the total is 2,147,483,647 cents, exactly the largest signed 32-bit integer. One cent more gives 2,147,483,648. It is still a whole number, but `intValueExact()` cannot represent it. The program prints `outside int`. This amount needs a wider column. A truncating conversion could hide both errors.

I also test a negative reversal for sign and unit preservation. A value already expressed in cents can pass every integer check after an accidental second multiplication by one hundred.

## Sources and further reading

- [Java SE 17 · BigDecimal](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/math/BigDecimal.html)
- [Checking halfway cases in decimal rounding](/blog/java-decimal-billing/#case-java-workshop-round-even)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

I’m happy to let the program convert 19.90 yuan to 1,990 fen. Deciding who gets half a fen takes just one line of rounding code. That’s the line I won’t sign on someone else’s behalf.

## A question to consider

The invoice says 0.005 yuan, but the settlement column accepts only whole fen. Nobody has decided what to do with half a fen yet. What would you keep separately so you could recalculate later?
