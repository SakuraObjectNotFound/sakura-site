---
title: "Define transitions for a research assistant"
description: "Collection, drafting and review consume different artefacts. Encode allowed transitions explicitly and let the caller log an unrecognised event while preserving state."
pubDate: "2026-12-04"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Agent Workflows"]
---

> Series date 2026-12-04. Written and first posted on 12 December 2026.

## Problem and approach

Spring AI Agent describes workflows and subagents in terms of explicit steps. Model one execution rule using the JDK so known inputs can exercise it deterministically.

## Run the experiment

Save the example as `WorkflowTransitions.java` and run `java WorkflowTransitions.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class WorkflowTransitions {
  static String step(String state, String event) {
    return switch (state + "/" + event) {
      case "collect/ready" -> "draft";
      case "draft/submit" -> "review";
      case "review/approve" -> "done";
      default -> state;
    };
  }

  public static void main(String[] args) {
    var actual1 = step("draft", "submit");
    if (!Objects.equals(actual1, "review")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = step("collect", "approve");
    if (!Objects.equals(actual2, "collect")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
review
collect
```

Submitting a draft enters review. Approval during collection leaves state unchanged because the artefact does not yet exist.

## Dated sources

- 2026-12-03 · [Spring AI Agent · Type-safe agentic foundations](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement/)

## Reflection

Replay an old event at each terminal state. A transition table makes it possible to enumerate no-ops and decide which deserve an alert.

## A question to consider

Should an unknown event trigger retry, logging or termination?
