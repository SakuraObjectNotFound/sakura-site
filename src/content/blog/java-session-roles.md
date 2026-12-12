---
title: "Project user-visible text from a session log"
description: "A session log mixes assistant prose with tool diagnostics. Project explicitly supported public parts and keep newly introduced kinds out of the transcript by default."
pubDate: "2026-10-25"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Chat Sessions"]
---

> Series date 2026-10-25. Written and first posted on 12 December 2026.

## Problem and approach

Spring AI's RC1 announcement discusses message parts and session memory. Test one application-owned session rule in isolation so its behaviour survives a change of store or SDK.

## Run the experiment

Save the example as `SessionRoles.java` and run `java SessionRoles.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class SessionRoles {
  static String visible(String kind, String body) {
    return Set.of("user.text", "assistant.text").contains(kind) ? body : "";
  }

  public static void main(String[] args) {
    var actual1 = visible("assistant.text", "Done");
    if (!Objects.equals(actual1, "Done")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = visible("tool.debug", "details");
    if (!Objects.equals(actual2, "")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
Done

```

Assistant text is projected while tool diagnostics yield no visible text. A real renderer must also escape its output.

## Dated sources

- 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## Reflection

Insert a new media kind. Keeping unknown parts private makes compatibility predictable, but a new public renderer needs its own tests.

## A question to consider

How can a public transcript retain provenance for a tool result?
