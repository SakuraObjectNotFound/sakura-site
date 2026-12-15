---
title: "Comparing decimal amounts against a cutoff"
description: "A price is a whisker from the cutoff. Give decimal arithmetic the final say. A shipping cutoff cares about numeric order even when the reconciliation key retains scale."
pubDate: 2026-11-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "金额离门槛差一丝，浮点数别急着替它签字。运费满额判断只关心金额顺序，对账键可能保留精度。"
---

Archive date 2026-11-05. First published on 2026-12-12.

A shipping cutoff cares about numeric order even when the reconciliation key retains scale.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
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

## Check the output

```text
-1
0
1
```

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Budgeting UTF-8 messages in bytes](/blog/java-workshop-utf8-bytes/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Numeric equality and representation equality support different checks. Distinguish them in the cutoff rule.

## A question to consider

Sort 2.0 and 2.00 by value, then deduplicate using object equality. How many prices survive?
