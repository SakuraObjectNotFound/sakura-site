---
title: "Test the exact expiry boundary of session memory"
description: "Pass the observation time into the policy function. Enforce the boundary on reads so delayed cache cleanup does not extend retention."
pubDate: "2026-10-29"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Chat Sessions"]
---

> Series date 2026-10-29. Written and first posted on 12 December 2026.

## Problem and approach

Spring AI's RC1 announcement discusses message parts and session memory. Test one application-owned session rule in isolation so its behaviour survives a change of store or SDK.

## Run the experiment

Save the example as `SessionExpiry.java` and run `java SessionExpiry.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class SessionExpiry {
  static boolean live(long expires, long now) {
    return now < expires;
  }

  public static void main(String[] args) {
    var actual1 = live(100, 99);
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = live(100, 100);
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

Ninety-nine is before expiry. At exactly one hundred the comparison changes and access expires.

## Dated sources

- 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## Reflection

Move two client clocks in opposite directions. Expiry belongs to a trusted server clock, while tests can inject a fixed observation time.

## A question to consider

How should a turn spanning the expiry boundary be handled?
