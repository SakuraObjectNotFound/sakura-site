---
title: "Detect a workflow repeatedly revisiting one step"
description: "A model may revisit retrieval to fill a gap. Count visits per node and flag a third revisit for inspection, retaining the earlier queries as evidence."
pubDate: "2026-12-11"
updatedDate: "2026-12-19"
tags: ["Java", "AI", "Agent Workflows"]
summaryZh: "模型可以合法地回到检索节点补资料。按节点统计访问次数，让第三次回访触发人工检查，并保留此前的查询词方便诊断。"
firstPublished: 2026-12-12
---

Returning to retrieval once can be a reasonable way to fill a gap. Several more visits deserve a trace a human can read. Count visits to the same step and preserve the path when the workflow stops.

## Java 17 · `java WorkflowLoopLimit.java`

```java
import java.util.*;

public class WorkflowLoopLimit {
  static boolean inspect(List<String> history, String node) {
    return Collections.frequency(history, node) >= 4;
  }

  public static void main(String[] args) {
    var actual1 = inspect(List.of("find", "find", "find"), "find");
    if (!Objects.equals(actual1, false)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = inspect(List.of("find", "find", "find", "find"), "find");
    if (!Objects.equals(actual2, true)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

**Output**

```text
false
true
```

The first arrival plus three revisits gives four visits. Three and four entries exercise both sides of the threshold.

## Dated sources

- [Java 17 · List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html)
- Release context · 2026-12-03 · [Spring AI Agent · Type-safe agentic foundations](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement/)

## Reflection

Distinguish four identical searches from four that uncover fresh evidence. A visit count flags a review; the query log explains why.

## A question to consider

Which intermediate outputs should accompany a loop-limit escalation?
