---
title: "Checking halfway cases in decimal rounding"
description: "A perfect tie. Which way does half-even rounding vote? A report uses half-even rounding. Test ties on opposite sides of an even neighbour."
pubDate: 2026-09-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "恰好卡在正中间，银行家舍入把票投给谁？报表四舍六入五成双时，碰到末位 5 要让相邻两格都进测试。"
---

Archive date 2026-09-01. First published on 2026-12-12.

A report uses half-even rounding. Test ties on opposite sides of an even neighbour.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
import java.math.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"2.5","3.5","-2.5"}) {
            System.out.println(new BigDecimal(s).setScale(0,RoundingMode.HALF_EVEN).toPlainString());
        }
    }
}
```

## Check the output

```text
2
4
-2
```

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Converting an invoice amount into exact cents](/blog/java-workshop-money-scale/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

Rounding each line before summing can differ from rounding the total. Specify where the rule applies.

## A question to consider

Round two amounts of 2.5 separately and add them. How far is that from rounding their sum?
