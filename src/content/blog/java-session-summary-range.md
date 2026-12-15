---
title: "Track the range covered by a conversation summary"
description: "Where does the summary stop? Give it a bookmark. A saved summary covers events through a watermark. Append only raw events beyond that watermark so the next prompt does not pay twice for the same history."
pubDate: "2026-10-27"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Chat Sessions"]
summaryZh: "一篇摘要管到第几轮？给它标个页码。摘要已经涵盖前十条事件。构造下一轮提示时只附上序号更大的原始事件，避免同一轮既以摘要出现又以原文重复。"
---

> Series date 2026-10-27. Written and first posted on 12 December 2026.

A summary includes message ten. Starting the verbatim tail at ten repeats a piece of the conversation. Store the last covered sequence number with the summary and begin the tail at its successor.

## Run the experiment

Save the example as `SessionSummaryRange.java` and run `java SessionSummaryRange.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class SessionSummaryRange {
  static List<Integer> suffix(int watermark, List<Integer> ordered) {
    return ordered.stream().filter(i -> i > watermark).toList();
  }

  public static void main(String[] args) {
    var actual1 = suffix(10, List.of(9, 10, 11));
    if (!Objects.equals(actual1, List.of(11))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = suffix(10, List.of(10));
    if (!Objects.equals(actual2, List.of())) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
[11]
[]
```

Ten is already summarised, leaving only eleven. The second fixture has no raw suffix to append.

## A summary through six that skipped five

The current summary ends at three. An update sees four and six and wants to advance the watermark to six. Will a late fifth message reach the next context? Compare maximum and contiguous watermarks.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
var available = List.of(4, 6);
var complete = List.of(4, 5, 6, 7);
int through = 3;
for (int n : available) {
    if (n != through + 1) break;
    through = n;
}
System.out.println(suffix(Collections.max(available), complete));
System.out.println(through + " " + suffix(through, complete));
```

**Additional output**

```text
[7]
4 [5, 6, 7]
```

Advancing to the maximum leaves only seven in the tail. Five disappears from both summary and original text. Stopping at four makes five, six and seven available after recovery. Six may need processing again, but coverage remains explicit.

Summarize only the continuous range and save its text and endpoint together. If earlier messages can change, include a source revision so a late summary cannot supersede newer edits.

## Dated sources

- [Find a gap in a session replay](/blog/java-session-sequence/)
- 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## Reflection

Append a message while summarisation is running. Record the watermark of the snapshot actually read or the next prompt can skip the new message.

## A question to consider

How would you verify continuous coverage when rebuilding a summary?
