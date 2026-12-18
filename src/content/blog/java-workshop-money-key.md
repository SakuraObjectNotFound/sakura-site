---
title: "Trailing zeros in monetary map keys"
description: "A billing aggregator receives both 2.0 and 2.00. Display precision and group identity are separate concerns."
pubDate: 2026-11-07
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "账单聚合器会同时收到 2.0 和 2.00。金额显示精度和分组键需要分别考虑。"
---

Two rows show 2.0 and 2.00. Use the raw BigDecimal values as hash keys and the report acquires two groups for the same amount.

## Java 17 · `java Demo.java`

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

**Output**

```text
2
2
2.01
```

## Two payments land in one drawer

I gave the two prices different order IDs. At reconciliation I need both the number of purchases and the number of distinct prices. A map that answers the second question beautifully can make order A disappear.

[Code and expected output](/downloads/sakura-java-labs-20261215.zip) · Add the following lines at the end of `main`.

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
