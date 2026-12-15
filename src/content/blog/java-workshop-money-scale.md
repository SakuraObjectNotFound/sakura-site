---
title: "Converting an invoice amount into exact cents"
description: "Every cent counts. What should happen to half of one? A payment endpoint accepts integer cents. Make incompatible precision visible at the conversion boundary."
pubDate: 2026-08-20
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "一分钱都不能少，半分钱又该怎么办？支付接口收整数分，解析字符串后应让小数精度不匹配在边界处显形。"
---

Archive date 2026-08-20. First published on 2026-12-12.

A payment endpoint accepts integer cents. Make incompatible precision visible at the conversion boundary.

## Run the three inputs on Java 17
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
- [Adding one calendar month to a billing date](/blog/java-workshop-period/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Try 0.001 and an amount outside the integer range. Both deserve explicit error handling.

## A question to consider

A payment API accepts whole cents. Which layer should decide whether to round or reject an amount of 1.255?
