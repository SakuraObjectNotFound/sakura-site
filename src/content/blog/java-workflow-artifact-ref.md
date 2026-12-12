---
title: "Pass immutable artefact references between steps"
description: "Hand the next node a document key and immutable revision instead of a long draft. Verify both on read so replay does not silently pick up a later edit."
pubDate: "2026-12-10"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Agent Workflows"]
---

> Series date 2026-12-10. Written and first posted on 12 December 2026.

## Problem and approach

Spring AI Agent describes workflows and subagents in terms of explicit steps. Model one execution rule using the JDK so known inputs can exercise it deterministically.

## Run the experiment

Save the example as `WorkflowArtifactRef.java` and run `java WorkflowArtifactRef.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class WorkflowArtifactRef {
  static boolean resolves(String key, long rev, String actualKey, long actualRev) {
    return key.equals(actualKey) && rev == actualRev;
  }

  public static void main(String[] args) {
    var actual1 = resolves("draft", 2, "draft", 2);
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = resolves("draft", 2, "draft", 3);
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

Key and revision must both match. A revision change alone makes drift visible on replay.

## Dated sources

- 2026-12-03 · [Spring AI Agent · Type-safe agentic foundations](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement/)

## Reflection

Overwrite the same key from a background process. Recording a revision in the reference only helps if storage can actually retrieve that revision.

## A question to consider

How would you establish that replay reads the artefact originally reviewed?
