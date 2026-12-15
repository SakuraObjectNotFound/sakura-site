---
title: "Test the exact expiry boundary of session memory"
description: "Memory expires at ten. What happens at ten on the dot? Pass the observation time into the policy function. Enforce the boundary on reads so delayed cache cleanup does not extend retention."
pubDate: "2026-10-29"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Chat Sessions"]
summaryZh: "记忆说好十点过期，十点整还记得吗？将当前时间作为参数传入，便于复现到期前一秒与恰好到期的区别。在应用读取层使用同一规则，缓存清理可以稍后执行。"
---

> Series date 2026-10-29. Written and first posted on 12 December 2026.

A memory entry expires at time 100 and a reader arrives at exactly 100. Pass the clock value into the check and test the last valid instant and the expiry boundary in consecutive assertions.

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
