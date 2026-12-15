---
title: "Check that an extracted quote occurs in the source"
description: "Quotation marks are cheap. Can you find the words inside them? One extra word in a quotation can change a returns policy. Match against the exact document revision. A match establishes presence, leaving interpretation for a separate check."
pubDate: "2026-06-24"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Structured Output"]
summaryZh: "引号很容易打，原文里真有这句话吗？摘要里的“免费退换”可能比原文多一个字。把引文按原样与当前文档版本匹配；这个检查只能证明文字出现过，语境还要另审。"
---

> Series date 2026-06-24. Written and first posted on 12 December 2026.

One extra word, “free”, changes what a returns policy promises. Before considering the interpretation, locate the entire quoted passage in the supplied source, including that added word.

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
