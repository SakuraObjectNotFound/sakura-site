---
title: "Define transitions for a research assistant"
description: "Even a filing assistant needs rules about skipping ahead. Collection, drafting and review consume different artefacts. Encode allowed transitions explicitly and let the caller log an unrecognised event while preserving state."
pubDate: "2026-12-04"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Agent Workflows"]
summaryZh: "整理资料也得按顺序来，别让草稿一步跳到归档。搜集、起草和审核各自读取不同产物。把可达的下一状态写成显式表，遇到未知事件保留原状态并由调用方记录，便于重放。"
---

> Series date 2026-12-04. Written and first posted on 12 December 2026.

An approval notice arrives while the workflow is still collecting material. Define which events each state accepts so an early notice cannot move an unwritten draft straight to delivery.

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
