---
title: "Track the range covered by a conversation summary"
description: "A saved summary covers events through a watermark. Append only raw events beyond that watermark so the next prompt does not pay twice for the same history."
pubDate: "2026-10-27"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Chat Sessions"]
---

> Series date 2026-10-27. Written and first posted on 12 December 2026.

## Problem and approach

Spring AI's RC1 announcement discusses message parts and session memory. Test one application-owned session rule in isolation so its behaviour survives a change of store or SDK.

## Run the experiment

Save the example as `SessionSummaryRange.java` and run `java SessionSummaryRange.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class SessionSummaryRange {
  static List<Integer> suffix(int watermark, List<Integer> ordered) {
    return ordered.stream().filter(i -> i > watermark).toList();
  }

  public static void main(String[] args) {
    var actual1 = suffix(10, List.of(9, 10, 11));
    if (!Objects.equals(actual1, List.of(11))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = suffix(10, List.of(10));
    if (!Objects.equals(actual2, List.of())) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
[11]
[]
```

Ten is already summarised, leaving only eleven. The second fixture has no raw suffix to append.

## Dated sources

- 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## Reflection

Append a message while summarisation is running. Record the watermark of the snapshot actually read or the next prompt can skip the new message.

## A question to consider

How would you verify continuous coverage when rebuilding a summary?
