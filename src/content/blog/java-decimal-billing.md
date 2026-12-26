---
title: "Why does a three-line bill change when you round at a different step?"
description: "Reconcile construction, sorting, key equality and rounding in one billing exercise."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "JDK 17"]
draft: false
summaryZh: "把构造、排序、键的相等性和舍入时点放进同一份对账练习。"
---

Each of three charges is 0.005, exactly half a cent. Which way should the till round it?

With `HALF_EVEN`, pick the nearest whole cent. In a tie, pick the even number. Half a cent sits between 0 and 1, so each line rounds to 0. Add those lines and we collect nothing. Add the original charges first and the total is 0.015. One and a half cents sits between 1 and 2, so this time we collect 2 cents.

Change the last charge to 0.010. Rounding each line now brings in 1 cent and rounding the total still brings in 2. Both paths use the same rule. Before inspecting Java, check when the contract calls for rounding.

[Download the Java 17 labs](/downloads/sakura-java-labs-20261215.zip). Open `java-workshop-decimal-exact`, run `java Demo.java` and compare the result with `expected.txt`. Each section names its file. The full program supplies the setup for excerpts.

<span id="case-java-workshop-decimal-exact"></span>

## Two ways to fail an integer import

The inventory sheet accepts 12.00, but the downstream counter has only 32 bits. The data team asks why an integer can still fail. I record the fractional and storage checks separately.

```java
import java.math.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"12.00","0.0","-9.000"}) {
            System.out.println(new BigDecimal(s).toBigIntegerExact());
        }

        for (String s : new String[]{"12.00", "12.01", "2147483648", "1E+3"}) {
            try {
                var n = new BigDecimal(s).toBigIntegerExact();
                try { System.out.println(n.intValueExact()); }
                catch (ArithmeticException e) { System.out.println("outside int"); }
            } catch (ArithmeticException e) {
                System.out.println("fraction");
            }
        }
    }
}
```

```text
12
0
-9
12
fraction
outside int
1000
```

Row two would lose 0.01 if truncated. Row three is integral but exceeds the signed 32-bit maximum by one. Row four uses exponent notation and still represents exactly one thousand. Integrality, range and input spelling are independent.

For a digits-only file I check the spelling before parsing. Recording the row number and the reason lets someone distinguish a data correction from a request to widen a column.

Complete example · `java-workshop-decimal-exact/Demo.java`

<span id="case-java-workshop-decimal-sort"></span>

## Can a discount threshold deduplicate prices?

Items priced at ten or above enter a promotion. Two prices differ only in displayed precision. Will sorting and then removing duplicates give me the same count as inserting them into a sorted set?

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

**Lines 4–8 of the full output**

```text
3
2
10.00 true
10.00 true
10.00 false
```

The counts of 3 and 2 turn on `10.0` and `10.00`. The stream’s `distinct` uses `equals`, which takes the decimal places into account and keeps both. In the `TreeSet` the two tens compare as equal and only one survives.

Now look at the three price tags. All read 10.00. The last item cost 9.999 before display rounding. That original price is what the promotion checks.

I put 9.999 in the acceptance test and ask which price governs the offer. Switching the comparison to the displayed value flips the third decision. Store the chosen basis with the result so a later reconciliation can repeat it.

Complete example · `java-workshop-decimal-sort/Demo.java`

<span id="case-java-workshop-money-key"></span>

## Two payments land in one drawer

I gave the two prices different order IDs. At reconciliation I need both the number of purchases and the number of distinct prices. A map that answers the second question beautifully can make order A disappear.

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

**Line 4 of the full output**

```text
2 {2=B} {2=[A, B]}
```

The first map uses BigDecimal equality, which includes scale. The second normalizes both keys to 2. Its second put finds an occupied slot and replaces the value. The third uses the price to select a list, then appends each order to it. All three results follow their respective contracts. Only the last preserves the two receipts under one price.

Deliver A again and the list grows to three. Deduplicate by order ID before grouping. In a multi-currency file I also include currency in the key, or two receipts denominated in different units end up sharing a drawer.

Complete example · `java-workshop-money-key/Demo.java`

<span id="case-java-workshop-round-even"></span>

## Remove the third line and a cent goes missing

Two lines are 1.005 and the third is 1.015. Rows display two decimals while the footer rounds the raw sum. I put both calculations side by side before discussing which row might carry a difference.

```java
var mode = RoundingMode.HALF_EVEN;
BigDecimal raw = BigDecimal.ZERO, shown = BigDecimal.ZERO;
for (String s : new String[]{"1.005", "1.005", "1.015"}) {
    var v = new BigDecimal(s);
    raw = raw.add(v);
    shown = shown.add(v.setScale(2, mode));
}
System.out.println(shown + " " + raw + " " + raw.setScale(2, mode));
```

**Line 4 of the full output**

```text
3.02 3.025 3.02
```

This time both paths agree. Each 1.005 loses half a cent, 1.015 gains half a cent, and the exact 3.025 also rounds down to an even final digit. A balanced fixture can accidentally protect a faulty assumption.

Remove the third line. The displayed rows total 2.00 and the rounded raw sum becomes 2.01. I keep both batches in the tests and record the rounding stage on export so readers know which figures can be added directly.

Complete example · `java-workshop-round-even/Demo.java`

## Sources

- [Java SE 17 · BigDecimal](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/math/BigDecimal.html)

## Reflection

Three zeroes on the receipt and two cents out of my pocket. It’s only when I go back to return the second item that I miss the half-cent the receipt never printed.

## A question to consider

Three lines of 0.005 each cost two cents in total after rounding. Tomorrow the customer returns only the second item. Choose an allocation rule and write the cents beside each line on today’s receipt. If the items come back separately in a different order, do the refunds still add up?
