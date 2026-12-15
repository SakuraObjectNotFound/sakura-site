---
title: "Resume drafting from a committed checkpoint"
description: "How much of the draft survived? Ask the last committed checkpoint. Commit the output before marking a step complete. On recovery, find the first unfinished stage in a fixed pipeline and verify the persisted output before trusting its marker."
pubDate: "2026-12-07"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Agent Workflows"]
summaryZh: "草稿写到哪儿算数？问最后一个存盘成功的检查点。每步产物写入成功后再记录完成标记。恢复时沿固定流程寻找第一个未完成阶段；中途写坏的产物应在记录标记前被检测出来。"
---

> Series date 2026-12-07. Written and first posted on 12 December 2026.

The fetch has committed its result, the draft is unfinished and the service restarts. Resume at the first step that lacks a committed output. A record that work began carries a different promise from one that its result is ready.

## Run the experiment

Save the example as `WorkflowCheckpoint.java` and run `java WorkflowCheckpoint.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class WorkflowCheckpoint {
  static String restart(Set<String> committed) {
    return List.of("fetch", "draft", "review").stream()
        .filter(n -> !committed.contains(n))
        .findFirst()
        .orElse("done");
  }

  public static void main(String[] args) {
    var actual1 = restart(Set.of("fetch"));
    if (!Objects.equals(actual1, "draft")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = restart(Set.of("fetch", "draft", "review"));
    if (!Objects.equals(actual2, "done")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
draft
done
```

With only fetch committed, drafting is next. A fully committed pipeline returns done and needs no additional model call.

## Dated sources

- 2026-12-03 · [Spring AI Agent · Type-safe agentic foundations](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement/)

## Reflection

Fail between storing an output and marking completion. Recovery can repeat the step, so writes must tolerate replacement or deduplicate by revision.

## A question to consider

Which checkpoints should expire when evidence changes?
