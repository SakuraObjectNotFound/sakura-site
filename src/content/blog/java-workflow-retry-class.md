---
title: "Choose retry behaviour from a step's side effects"
description: "Scoring a draft is repeatable. A lost receipt after a payment needs reconciliation. Include both operation type and failure kind before spending a retry allowance."
pubDate: "2026-12-09"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Agent Workflows"]
---

> Series date 2026-12-09. Written and first posted on 12 December 2026.

## Problem and approach

Spring AI Agent describes workflows and subagents in terms of explicit steps. Model one execution rule using the JDK so known inputs can exercise it deterministically.

## Run the experiment

Save the example as `WorkflowRetryClass.java` and run `java WorkflowRetryClass.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class WorkflowRetryClass {
  static String recover(boolean readOnly, boolean transientFailure) {
    if (!transientFailure) return "inspect";
    return readOnly ? "retry" : "reconcile";
  }

  public static void main(String[] args) {
    var actual1 = recover(true, true);
    if (!Objects.equals(actual1, "retry")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = recover(false, true);
    if (!Objects.equals(actual2, "reconcile")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
retry
reconcile
```

Both failures are transient. The read can retry while the write first enters reconciliation.

## Dated sources

- 2026-12-03 · [Spring AI Agent · Type-safe agentic foundations](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement/)

## Reflection

Drop the receipt after payment succeeds. A transient network error leaves the business outcome uncertain, so reconcile with the transaction identifier.

## A question to consider

Which operations could use an idempotency key to change their recovery policy?
