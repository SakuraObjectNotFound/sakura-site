---
title: "Trailing zeros in monetary map keys"
description: "Two prices differ by a trailing zero. How many rooms does the map book? A billing aggregator receives both 2.0 and 2.00. Display precision and group identity are separate concerns."
pubDate: 2026-11-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "两个金额只差一个尾零，Map 给它们开了几间房？账单聚合器会同时收到 2.0 和 2.00。金额显示精度和分组键需要分别考虑。"
---

Archive date 2026-11-07. First published on 2026-12-12.

A billing aggregator receives both 2.0 and 2.00. Display precision and group identity are separate concerns.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
import java.math.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"2.0","2.00","2.01"}) {
            System.out.println(new BigDecimal(s).stripTrailingZeros().toPlainString());
        }
    }
}
```

## Check the output

```text
2
2
2.01
```

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Comparing decimal amounts against a cutoff](/blog/java-workshop-decimal-sort/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

A numeric key groups equal amounts while the original scale can still drive invoice display.

## A question to consider

Two amounts differ by one trailing zero. If both are normalised and written as map keys, which value remains?
