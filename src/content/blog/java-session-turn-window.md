---
title: "Trim chat history by complete turns"
description: "Trim the chat without leaving an answer looking for its question. A message-count window can separate a tool result from the question that produced it. Group completed turns in chronological order before taking the last k."
pubDate: "2026-10-24"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Chat Sessions"]
summaryZh: "聊天记录瘦身，别把问题和回答拆散了。截取最后几条消息容易把工具结果和发起它的问题拆散。先将消息归入有序且已完成的轮次，再取最后 k 轮。"
---

> Series date 2026-10-24. Written and first posted on 12 December 2026.

A reply makes more sense with the question that prompted it. When the input window shrinks, work backwards in complete turns so the first item retained still has its conversational context.

## Run the experiment

Save the example as `SessionTurnWindow.java` and run `java SessionTurnWindow.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class SessionTurnWindow {
  static List<String> tail(List<String> turns, int k) {
    if (k < 0) throw new IllegalArgumentException();
    return List.copyOf(turns.subList(Math.max(0, turns.size() - k), turns.size()));
  }

  public static void main(String[] args) {
    var actual1 = tail(List.of("q1", "q2", "q3"), 2);
    if (!Objects.equals(actual1, List.of("q2", "q3")))
      throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = tail(List.of("q1"), 0);
    if (!Objects.equals(actual2, List.of())) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
[q2, q3]
[]
```

The last two of three turns are q2 and q3. A zero budget produces matching slice bounds and an empty window.

## A three-turn window with room for one

The window asks for three recent turns with ten units reserved for history. Their costs are two, nine and three. Keep a contiguous suffix, then replace the last turn with a very long attachment summary.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
var turns = List.of("first", "middle", "last");
for (int[] costs : new int[][]{{2,9,3}, {2,9,11}, {2,7,3}}) {
    int left = 10, keep = 0;
    for (int j = costs.length - 1; j >= 0 && costs[j] <= left; j--) {
        left -= costs[j];
        keep++;
    }
    System.out.println(tail(turns, keep) + " " + left);
}
```

**Additional output**

```text
[last] 7
[] 10
[middle, last] 0
```

Seven units remain in the first case. The earliest turn fits, but skipping the middle could lose the subject of the final turn. An empty list in the second case signals a decision for the caller. The last case fits two turns exactly.

Reserve space separately for the current question. For an oversized prior turn, keep the necessary conclusions and sources and recount the request. Ask for a narrower attachment or question if it still exceeds the limit.

## Dated sources

- [Budget attachments in a multimodal session](/blog/java-session-attachments/)
- 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## Reflection

Use a turn containing three tool calls. A turn-aware window still needs token accounting when one large turn can exhaust the context.

## A question to consider

What would you do when one complete turn exceeds the context budget?
