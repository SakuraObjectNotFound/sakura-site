---
title: "Reassemble out-of-order tool results"
description: "Tool three handed in first. Which box gets its answer? Balance and shipping lookups finish at different times. Restore request order using unique call IDs and preserve a pending marker for a missing reply."
pubDate: "2026-07-11"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Tool Calling"]
summaryZh: "第三个工具抢先交卷，答案该放哪一格？同时查余额和运费时，回包顺序取决于网络。按发出时的调用 ID 重排；缺少响应应留下待处理标记。生产中为每轮生成唯一 ID。"
---

> Series date 2026-07-11. Written and first posted on 12 December 2026.

In a parallel lookup, the first question can easily receive the last reply. Carry each call ID into the result assembly step so the answer for A stays attached to A, whatever order the packets arrive in.

## Run the experiment

Save the example as `ToolCorrelate.java` and run `java ToolCorrelate.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class ToolCorrelate {
  static List<String> ordered(List<String> ids, Map<String, String> replies) {
    return ids.stream().map(id -> replies.getOrDefault(id, "PENDING")).toList();
  }

  public static void main(String[] args) {
    var actual1 = ordered(List.of("b", "a"), Map.of("a", "x", "b", "y"));
    if (!Objects.equals(actual1, List.of("y", "x"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = ordered(List.of("c"), Map.of());
    if (!Objects.equals(actual2, List.of("PENDING")))
      throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
[y, x]
[PENDING]
```

The request places b before a, so y comes first. An absent c leaves a pending marker instead of borrowing another reply.

## Two replies claim the same call ID

Request price and stock concurrently. Stock arrives first. Price is followed by an identical repeat and then a conflicting value. A simple map would keep the final write. Detect the conflict before overwriting anything.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
var ids = List.of("price","stock","eta");
var replies = new HashMap<String,String>();
var conflicts = new TreeSet<String>();
for (String[] e : new String[][]{{"stock","3"},{"price","10"},{"price","10"},{"price","12"}}) {
    String prior = replies.putIfAbsent(e[0], e[1]);
    if (prior != null && !prior.equals(e[1])) conflicts.add(e[0]);
}
for (String id : conflicts) replies.put(id, "CONFLICT");
System.out.println(ordered(ids, replies));
```

**Additional output**

```text
[CONFLICT, 3, PENDING]
```

The identical price repeat changes nothing. Ten and twelve together produce a conflict marker in the price slot. Stock remains second and the missing arrival estimate keeps its place. Readers can distinguish a pending result from one needing investigation.

Give each invocation its own ID and accept replies only for the current turn. Store status separately from the business value so that an item literally named `PENDING` remains unambiguous.

## Dated sources

- [Find a gap in a session replay](/blog/java-session-sequence/)
- 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)

## Reflection

Reverse completion times. The assembled prompt should be identical and the timing record should change. A missing reply encoded as empty text makes this harder to test.

## A question to consider

How should a client handle two distinct results carrying one call ID?
