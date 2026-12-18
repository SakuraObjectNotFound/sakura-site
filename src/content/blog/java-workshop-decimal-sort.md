---
title: "Comparing decimal amounts against a cutoff"
description: "A shipping cutoff cares about numeric order even when the reconciliation key retains scale."
pubDate: 2026-11-05
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "运费满额判断只关心金额顺序，对账键可能保留精度。"
---

Free shipping starts at 50. A basket totals 50.00. Compare their numeric values for eligibility and decide separately how many places to print.

## Java 17 · `java Demo.java`

```java
import java.math.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"9.99","10.00","10.01"}) {
            System.out.println(Integer.signum(new BigDecimal(s).compareTo(BigDecimal.TEN)));
        }
    }
}
```

**Output**

```text
-1
0
1
```

## Can a discount threshold deduplicate prices?

Items priced at ten or above enter a promotion. Two prices differ only in displayed precision. Will sorting and then removing duplicates give me the same count as inserting them into a sorted set?

[Code and expected output](/downloads/sakura-java-labs-20261215.zip) · Add the following lines at the end of `main`.

```java
var prices = java.util.List.of(new BigDecimal("10.0"),
    new BigDecimal("10.00"), new BigDecimal("9.999"));
System.out.println(prices.stream().sorted().distinct().count());
System.out.println(new java.util.TreeSet<>(prices).size());
for (var p : prices) {
    var shown = p.setScale(2, RoundingMode.HALF_UP);
    System.out.println(shown + " " + (p.compareTo(BigDecimal.TEN) >= 0));
}
```

**Additional output**

```text
3
2
10.00 true
10.00 true
10.00 false
```

Stream distinct uses equality. The sorted set treats a comparison of zero as a matching entry. The bigger surprise is the third label. All three print identically, yet the last one fails because the threshold saw the original value before display rounding.

I put 9.999 in the acceptance test and ask which price governs the offer. Switching the comparison to the displayed value flips the third decision. Store the chosen basis with the result so a later reconciliation can repeat it.

## Sources and further reading

- [Java SE 17 · BigDecimal](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/math/BigDecimal.html)
- [Trailing zeros in monetary map keys](/blog/java-workshop-money-key/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Budgeting UTF-8 messages in bytes](/blog/java-workshop-utf8-bytes/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Numeric equality and representation equality support different checks. Distinguish them in the cutoff rule.

## A question to consider

Sort 2.0 and 2.00 by value, then deduplicate using object equality. How many prices survive?
