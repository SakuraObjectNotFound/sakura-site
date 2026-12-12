---
title: "Find workflow steps whose prerequisites are complete"
description: "A briefing waits for retrieval and deduplication. Check prerequisite membership and exclude completed nodes. In a live scheduler, follow the query with an atomic claim."
pubDate: "2026-12-05"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Agent Workflows"]
---

> Series date 2026-12-05. Written and first posted on 12 December 2026.

## Problem and approach

Spring AI Agent describes workflows and subagents in terms of explicit steps. Model one execution rule using the JDK so known inputs can exercise it deterministically.

## Run the experiment

Save the example as `WorkflowDependencies.java` and run `java WorkflowDependencies.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class WorkflowDependencies {
  static boolean ready(String node, Set<String> needs, Set<String> done) {
    return !done.contains(node) && done.containsAll(needs);
  }

  public static void main(String[] args) {
    var actual1 = ready("draft", Set.of("find"), Set.of("find"));
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = ready("draft", Set.of("find", "clean"), Set.of("find"));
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

Completed retrieval releases a draft depending on retrieval alone. Adding unfinished cleanup blocks it.

## Dated sources

- 2026-12-03 · [Spring AI Agent · Type-safe agentic foundations](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement/)

## Reflection

Introduce a dependency cycle. Every node can stay unready indefinitely, so test graph validation separately from runtime readiness.

## A question to consider

Which downstream steps remain viable after a prerequisite fails?
