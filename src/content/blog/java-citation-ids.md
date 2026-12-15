---
title: "Validate answer citations against the retrieved set"
description: "A splendid reference to source six in a packet of five. A document may exist in the corpus without ever entering the prompt. Validate each citation against the IDs supplied for this particular answer."
pubDate: "2026-06-27"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Structured Output"]
summaryZh: "答案引用了第六条，资料一共只有五条。资料库可能有一万份文档，本轮只给模型三份。引用校验要对照本轮的 ID 集合，否则一个真实存在但本轮没见过的文档也会蒙混过关。"
---

> Series date 2026-06-27. Written and first posted on 12 December 2026.

A sentence ends with a tidy reference to p9. The request contained only three passages. Before showing the citation to a reader, compare it with the list of passage IDs actually sent with this request.

## Run the experiment

Save the example as `CitationIds.java` and run `java CitationIds.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class CitationIds {
  static boolean cited(Set<String> context, List<String> refs) {
    return !refs.isEmpty() && context.containsAll(refs);
  }

  public static void main(String[] args) {
    var actual1 = cited(Set.of("p1", "p2"), List.of("p2"));
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = cited(Set.of("p1"), List.of("p9"));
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

The first context contains p2. A well-formed p9 in the second answer still fails the membership test.

## Dated sources

- 2026-06-23 · [Spring AI · Self-Correcting Structured Output](https://spring.io/blog/2026/06/23/spring-ai-self-correcting-structured-output/)

## Reflection

Swap the passages and repeat the check. Stable IDs survive reordering. Temporary ordinal citations need the exact prompt mapping saved with them.

## A question to consider

Which revision should a published citation resolve to after re-chunking?
