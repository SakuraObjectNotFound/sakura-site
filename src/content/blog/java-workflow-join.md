---
title: "Join parallel research tasks by task ID"
description: "Parallel tasks meet at the bus stop. Can we leave one behind? Two retrievers own different collections. Duplicate completion notices from one retriever cannot stand in for the other. Join by expected task IDs."
pubDate: "2026-12-06"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Agent Workflows"]
summaryZh: "几条支线回到集合点，少一个人能发车吗？两个检索器各负责一个资料库。重复完成通知不应代替另一侧的完成事件，使用任务标识集合判断是否可以开始合稿。"
---

> Series date 2026-12-06. Written and first posted on 12 December 2026.

A parallel search expects two sources. Two completion notices in the inbox may both belong to the same retriever. Record which task IDs have finished before releasing the combined result.

## Run the experiment

Save the example as `WorkflowJoin.java` and run `java WorkflowJoin.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class WorkflowJoin {
  static boolean joined(Set<String> expected, List<String> signals) {
    return !expected.isEmpty() && new HashSet<>(signals).containsAll(expected);
  }

  public static void main(String[] args) {
    var actual1 = joined(Set.of("a", "b"), List.of("a", "a"));
    if (!Objects.equals(actual1, false)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = joined(Set.of("a", "b"), List.of("b", "a"));
    if (!Objects.equals(actual2, true)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
false
true
```

Two notices for a still represent one task. Notices for b followed by a satisfy both prerequisites.

## Dated sources

- 2026-12-03 · [Spring AI Agent · Type-safe agentic foundations](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement/)

## Reflection

Deliver a completion from a different research run. Key joins by run ID and node ID to prevent a stale signal releasing the draft.

## A question to consider

Should a report be released with an explicitly failed branch?
