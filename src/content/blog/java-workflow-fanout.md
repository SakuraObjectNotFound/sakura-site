---
title: "Bound document fan-out by the remaining allowance"
description: "The document split into ten jobs. How many fit today’s allowance? One upload can otherwise trigger fifty model calls. Deduplicate document IDs in input order, allocate only the remaining allowance and retain the rest for a later batch."
pubDate: "2026-12-08"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Agent Workflows"]
summaryZh: "文档一拆十，今天的配额还够几份？一次输入五十份文档可能触发五十次模型调用。先按稳定顺序去重并截取本轮名额，把剩余文档留在未处理清单中。"
---

> Series date 2026-12-08. Written and first posted on 12 December 2026.

A document appears twice in a list that has only a few processing slots. Deduplicate in input order before spending the slots. The resulting sequence explains which file ran and which still has to wait.

## Run the experiment

Save the example as `WorkflowFanout.java` and run `java WorkflowFanout.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class WorkflowFanout {
  static List<String> dispatch(List<String> docs, int slots) {
    return docs.stream().distinct().limit(slots).toList();
  }

  public static void main(String[] args) {
    var actual1 = dispatch(List.of("a", "a", "b", "c"), 2);
    if (!Objects.equals(actual1, List.of("a", "b"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = dispatch(List.of("a"), 0);
    if (!Objects.equals(actual2, List.of())) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
[a, b]
[]
```

Document a occupies one slot and leaves room for b. Zero allowance produces no work for the executor.

## Dated sources

- 2026-12-03 · [Spring AI Agent · Type-safe agentic foundations](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement/)

## Reflection

Mix one huge document with many tiny ones. A document-count cap bounds calls, while bytes or tokens still need a separate budget.

## A question to consider

How will deferred documents get a fair turn in the next batch?
