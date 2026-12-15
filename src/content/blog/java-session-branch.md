---
title: "Fork a chat from a selected turn"
description: "Restart at turn three without spoilers from turn four. Editing an earlier question creates a new branch. Copy the immutable prefix before that question and give subsequent events their own branch identifier."
pubDate: "2026-10-30"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Chat Sessions"]
summaryZh: "想从第三轮重来，第四轮的剧透怎么办？编辑早先的问题时，复制分叉点之前的历史。让两条分支共享不可变的历史内容，并为后续消息使用不同的分支 ID。"
---

> Series date 2026-10-30. Written and first posted on 12 December 2026.

A reader edits the second question to try another answer. The new branch inherits the earlier exchange while the original answer stays where it was. Sketch the fork with three short messages before choosing which prefix to copy.

## Run the experiment

Save the example as `SessionBranch.java` and run `java SessionBranch.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class SessionBranch {
  static List<String> prefix(List<String> turns, int editedIndex) {
    return List.copyOf(turns.subList(0, editedIndex));
  }

  public static void main(String[] args) {
    var actual1 = prefix(List.of("a", "b", "c"), 1);
    if (!Objects.equals(actual1, List.of("a"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = prefix(List.of("a"), 0);
    if (!Objects.equals(actual2, List.of())) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
[a]
[]
```

Editing index one copies only index zero. An immutable list prevents edits through this particular reference.

## Dated sources

- 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## Reflection

A fork at the first turn has an empty prefix. Carrying over the edited message calls for a separate action that saves its new content.

## A question to consider

How should deletion inside a branch affect the original conversation?
