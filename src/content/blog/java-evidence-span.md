---
title: "Check that an extracted quote occurs in the source"
description: "One extra word in a quotation can change a returns policy. Match against the exact document revision. A match establishes presence, leaving interpretation for a separate check."
pubDate: "2026-06-24"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Structured Output"]
---

> Series date 2026-06-24. Written and first posted on 12 December 2026.

## Problem and approach

Spring AI 2.0 supports mapping model output to structured types. Start after extraction and test the application rule that determines whether a value can enter storage.

## Run the experiment

Save the example as `EvidenceSpan.java` and run `java EvidenceSpan.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class EvidenceSpan {
  static boolean quoted(String doc, String quote) {
    return !quote.isBlank() && doc.contains(quote);
  }

  public static void main(String[] args) {
    var actual1 = quoted("Returns within 30 days", "30 days");
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = quoted("Returns within 30 days", "free returns");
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

The first quotation occurs contiguously. Adding “free” introduces a promise the document does not contain.

## Dated sources

- 2026-06-23 · [Spring AI · Self-Correcting Structured Output](https://spring.io/blog/2026/06/23/spring-ai-self-correcting-structured-output/)

## Reflection

Try quoting “free returns” from “we previously did not offer free returns”. It is a useful counterexample to a substring check that ignores negation.

## A question to consider

What evidence would show that an exact quote supports the answer's conclusion?
