---
title: "Detect duplicate invoice lines by source position"
description: "One purchase, two appearances on the invoice. The same product can legitimately appear twice. Use a unique source position for each line, adding a page number on multi-page invoices."
pubDate: "2026-06-28"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Structured Output"]
summaryZh: "发票只买过一次，明细怎么报了两遍？同一商品可合法地出现在两行。用页内唯一行号检查重复，给跨页资料再加页号；用商品名去重会吞掉真实购买记录。"
---

> Series date 2026-06-28. Written and first posted on 12 December 2026.

Page two has a second line of its own. Reading that line once is different from reading page one’s second line twice. Keep the page number in the identifier so a reviewer can trace a duplicate to its source.

## Run the experiment

Save the example as `ExtractionDuplicates.java` and run `java ExtractionDuplicates.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class ExtractionDuplicates {
  static boolean unique(List<String> positions) {
    return new HashSet<>(positions).size() == positions.size();
  }

  public static void main(String[] args) {
    var actual1 = unique(List.of("p1:2", "p2:2"));
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = unique(List.of("p1:2", "p1:2"));
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
true
false
```

Line two on two different pages has two origins. Repeating p1:2 shrinks the set relative to the input list.

## Dated sources

- 2026-06-23 · [Spring AI · Self-Correcting Structured Output](https://spring.io/blog/2026/06/23/spring-ai-self-correcting-structured-output/)

## Reflection

Use two lines with identical descriptions and prices. Distinct source positions still separate them, which justifies carrying provenance into storage.

## A question to consider

What other provenance could identify a line after OCR reorders it?
