---
title: "Trailing zeros in monetary map keys"
description: "Two prices differ by a trailing zero. How many rooms does the map book? A billing aggregator receives both 2.0 and 2.00. Display precision and group identity are separate concerns."
pubDate: 2026-11-07
firstPublished: 2026-12-12
updatedDate: 2026-12-15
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

## Two payments land in one drawer

I gave the two prices different order IDs. At reconciliation I need both the number of purchases and the number of distinct prices. A map that answers the second question beautifully can make order A disappear.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
var raw = new java.util.HashMap<BigDecimal, String>();
var last = new java.util.HashMap<BigDecimal, String>();
var groups = new java.util.HashMap<BigDecimal, java.util.List<String>>();
for (String id : java.util.List.of("A", "B")) {
    var price = new BigDecimal(id.equals("A") ? "2.0" : "2.00");
    var key = price.stripTrailingZeros();
    raw.put(price, id);
    last.put(key, id);
    groups.computeIfAbsent(key, k -> new java.util.ArrayList<>()).add(id);
}
System.out.println(raw.size() + " " + last + " " + groups);
```

**Additional output**

```text
2 {2=B} {2=[A, B]}
```

The first map uses BigDecimal equality, which includes scale. The second normalizes both keys to 2. Its second put finds an occupied slot and replaces the value. The third uses the price to select a list, then appends each order to it. All three results follow their respective contracts. Only the last preserves the two receipts under one price.

Deliver A again and the list grows to three. Deduplicate by order ID before grouping. In a multi-currency file I also include currency in the key, or two receipts denominated in different units end up sharing a drawer.

## Sources and further reading

- [Java SE 17 · BigDecimal](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/math/BigDecimal.html)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Comparing decimal amounts against a cutoff](/blog/java-workshop-decimal-sort/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

A numeric key groups equal amounts while the original scale can still drive invoice display.

## A question to consider

Two amounts differ by one trailing zero. If both are normalised and written as map keys, which value remains?
