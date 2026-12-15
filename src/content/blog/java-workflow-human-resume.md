---
title: "Resume a workflow after a human review"
description: "The service restarted while approval was pending. What survives the wait? Only a waiting instance consumes a review result. Rejection reopens editing, approval releases the deliverable, and a late duplicate leaves a terminal run alone."
pubDate: "2026-12-10"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Agent Workflows"]
summaryZh: "等审批等到服务重启，签过的字还算数吗？只有等待人工的实例才应消费审阅结果。把拒绝送回编辑、通过送到交付，状态已结束时忽略重复通知并保留审计记录。"
---

> Series date 2026-12-10. Written and first posted on 12 December 2026.

A reviewer follows an old notification and clicks approve on a draft delivered yesterday. Check that the instance is still waiting for a decision before consuming the result.

## Run the experiment

Save the example as `WorkflowHumanResume.java` and run `java WorkflowHumanResume.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class WorkflowHumanResume {
  static String reviewed(String state, boolean approved) {
    if (!state.equals("waiting")) return state;
    return approved ? "deliver" : "edit";
  }

  public static void main(String[] args) {
    var actual1 = reviewed("waiting", false);
    if (!Objects.equals(actual1, "edit")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = reviewed("done", true);
    if (!Objects.equals(actual2, "done")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
edit
done
```

A rejection while waiting reopens editing. Approval on an already completed run leaves the terminal state intact.

## Dated sources

- 2026-12-03 · [Spring AI Agent · Type-safe agentic foundations](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement/)

## Reflection

Deliver approval and withdrawal concurrently. A conditional update on the waiting state prevents double delivery.

## A question to consider

How should conflicting approval events be ordered?
