---
title: "Cross-check extracted invoice totals"
description: "Individually valid numbers can still disagree. For a fixture with no tax or discount, sum the line amounts in cents and compare with the printed total."
pubDate: "2026-06-30"
updatedDate: "2026-12-19"
tags: ["Java", "AI", "Structured Output"]
summaryZh: "三个字段各自通过类型校验仍可能对不上账。这里限定为不含税费和折扣的分币行项目，逐行加总后与票面合计核对。"
firstPublished: 2026-12-12
---

An invoice prints the quantity, unit price and line total side by side. Those three fields give the importer a second way to read the amount. Put them in agreed units before comparing the printed and calculated totals.

## Java 17 · `java LineTotal.java`

```java
import java.util.*;

public class LineTotal {
  static boolean balances(List<Integer> lines, long total) {
    return !lines.isEmpty()
        && lines.stream().allMatch(n -> n >= 0)
        && lines.stream().mapToLong(Integer::longValue).sum() == total;
  }

  public static void main(String[] args) {
    var actual1 = balances(List.of(125, 275), 400);
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = balances(List.of(125, 275), 399);
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

**Output**

```text
true
false
```

The line amounts total 400 cents. Changing only the printed total isolates the consistency check.

## Dated sources

- [Java 17 · List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html)
- Release context · 2026-06-23 · [Spring AI · Self-Correcting Structured Output](https://spring.io/blog/2026/06/23/spring-ai-self-correcting-structured-output/)

## Reflection

Introduce a discount while keeping the printed total. Failure now reveals a missing accounting term. Calling the model again cannot repair the formula.

## A question to consider

How would you reconcile totals when some lines include tax and others do not?
