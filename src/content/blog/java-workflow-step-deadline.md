---
title: "Pass a remaining deadline to each workflow step"
description: "Two seconds left. Every subtask would like both of them. A ten-second retrieval timeout makes little sense with two seconds left on the parent. Use readings from one monotonic clock and cap the step by the remaining budget."
pubDate: "2026-12-08"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Agent Workflows"]
summaryZh: "总共只剩两秒，每个子任务都想再要两秒。父请求只剩两秒时，给检索步骤配置十秒超时会拖住整条链。用同一单调时钟的毫秒值比较局部上限和剩余时间，零表示跳过。"
---

> Series date 2026-12-08. Written and first posted on 12 December 2026.

A user request has two seconds left and its next lookup normally gets ten. Recalculate the remaining time before starting the lookup and pass the smaller allowance down.

## Run the experiment

Save the example as `WorkflowStepDeadline.java` and run `java WorkflowStepDeadline.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class WorkflowStepDeadline {
  static long allowance(long deadline, long now, long stepCap) {
    if (stepCap < 0) throw new IllegalArgumentException();
    return now >= deadline ? 0 : Math.min(stepCap, deadline - now);
  }

  public static void main(String[] args) {
    var actual1 = allowance(100, 80, 50);
    if (!Objects.equals(actual1, 20L)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = allowance(100, 100, 50);
    if (!Objects.equals(actual2, 0L)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
20
0
```

Twenty units remain on the parent, constraining a step capped at fifty. Equality with the deadline returns zero.

## Dated sources

- 2026-12-03 · [Spring AI Agent · Type-safe agentic foundations](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement/)

## Reflection

Let queueing consume most of the parent deadline. Recompute the allowance at dispatch, since the value at enqueue can be stale.

## A question to consider

What should a deadline look like to a user midway through a stream?
