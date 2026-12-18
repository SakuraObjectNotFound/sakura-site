---
title: "Parsing whole counts stored with decimal zeros"
description: "A legacy report stores counts as decimal strings. A migration should accept trailing zeros and reject a genuine fraction."
pubDate: 2026-02-16
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "旧报表把计数写成小数文本，迁移时要接受尾零并拒绝真正的小数。"
---

Two instruments report 7.00 and 7.01. An integer column can store the first reading exactly. Writing seven for the second throws away precision.

## Java 17 · `java Demo.java`

```java
import java.math.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"12.00","0.0","-9.000"}) {
            System.out.println(new BigDecimal(s).toBigIntegerExact());
        }
    }
}
```

**Output**

```text
12
0
-9
```

## Two ways to fail an integer import

The inventory sheet accepts 12.00, but the downstream counter has only 32 bits. The data team asks why an integer can still fail. I record the fractional and storage checks separately.

[Code and expected output](/downloads/sakura-java-labs-20261215.zip) · Add the following lines at the end of `main`.

```java
for (String s : new String[]{"12.00", "12.01", "2147483648", "1E+3"}) {
    try {
        var n = new BigDecimal(s).toBigIntegerExact();
        try { System.out.println(n.intValueExact()); }
        catch (ArithmeticException e) { System.out.println("outside int"); }
    } catch (ArithmeticException e) {
        System.out.println("fraction");
    }
}
```

**Additional output**

```text
12
fraction
outside int
1000
```

Row two would lose 0.01 if truncated. Row three is integral but exceeds the signed 32-bit maximum by one. Row four uses exponent notation and still represents exactly one thousand. Integrality, range and input spelling are independent.

For a digits-only file I check the spelling before parsing. Recording the row number and the reason lets someone distinguish a data correction from a request to widen a column.

## Sources and further reading

- [Java SE 17 · BigDecimal](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/math/BigDecimal.html)
- [Converting an invoice amount into exact cents](/blog/java-workshop-money-scale/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Testing blank form values with nonbreaking spaces](/blog/java-workshop-blank/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Feed 12.01 into the error path as well. Silent truncation would lose part of a record.

## A question to consider

Change the fractional part of the first input to .01. Which conversion rejects it, and where would you preserve the row number?
