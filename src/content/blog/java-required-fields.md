---
title: "Find missing fields in an extracted record"
description: "Before importing an expense claim, list every missing field in declaration order. A reviewer can request all corrections in one pass."
pubDate: "2026-06-25"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Structured Output"]
---

> Series date 2026-06-25. Written and first posted on 12 December 2026.

## Problem and approach

Spring AI 2.0 supports mapping model output to structured types. Start after extraction and test the application rule that determines whether a value can enter storage.

## Run the experiment

Save the example as `RequiredFields.java` and run `java RequiredFields.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class RequiredFields {
  static List<String> missing(Map<String, String> row) {
    return List.of("vendor", "amount").stream()
        .filter(k -> row.getOrDefault(k, "").isBlank())
        .toList();
  }

  public static void main(String[] args) {
    var actual1 = missing(Map.of("vendor", "Ada", "amount", "8"));
    if (!Objects.equals(actual1, List.of())) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = missing(Map.of("vendor", " "));
    if (!Objects.equals(actual2, List.of("vendor", "amount")))
      throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
[]
[vendor, amount]
```

Contract order determines the report order. A blank vendor and an absent amount both surface in the second case.

## Dated sources

- 2026-06-23 · [Spring AI · Self-Correcting Structured Output](https://spring.io/blog/2026/06/23/spring-ai-self-correcting-structured-output/)

## Reflection

Enter the string zero as the amount. Separating presence from numerical validity keeps a legitimate zero out of the missing-field report.

## A question to consider

Should omission, blank text and explicit null take different paths?
