---
title: "Define transitions for a research assistant"
description: "Collection, drafting and review consume different artefacts. Encode allowed transitions explicitly and let the caller log an unrecognised event while preserving state."
pubDate: "2026-12-04"
updatedDate: "2026-12-19"
tags: ["Java", "AI", "Agent Workflows"]
summaryZh: "搜集、起草和审核各自读取不同产物。把可达的下一状态写成显式表，遇到未知事件保留原状态并由调用方记录，便于重放。"
firstPublished: 2026-12-12
---

An approval notice arrives while the workflow is still collecting material. Define which events each state accepts so an early notice cannot move an unwritten draft straight to delivery.

## Java 17 · `java WorkflowTransitions.java`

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

**Output**

```text
review
collect
```

Submitting a draft enters review. Approval during collection leaves state unchanged because the artefact does not yet exist.

## Dated sources

- [Java 17 · JLS 14.11](https://docs.oracle.com/javase/specs/jls/se17/html/jls-14.html#jls-14.11)
- Release context · 2026-12-03 · [Spring AI Agent · Type-safe agentic foundations](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement/)

## Reflection

Replay an old event at each terminal state. A transition table makes it possible to enumerate no-ops and decide which deserve an alert.

## A question to consider

Should an unknown event trigger retry, logging or termination?
