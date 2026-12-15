---
title: "Detect concurrent edits to a chat session"
description: "The left tab finishes a sentence. The right tab rewrites the ending. Two tabs read revision seven. Once the first writer advances it, the second must reload. An atomic variable models a database update conditioned on the previous version."
pubDate: "2026-10-26"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Chat Sessions"]
summaryZh: "左边标签页刚说完，右边已经抢着改结局。两个浏览器同时读到版本 7。第一个写入后推进版本，第二个需要重新读取。示例用原子变量模拟数据库里的带版本条件更新。"
---

> Series date 2026-10-26. Written and first posted on 12 December 2026.

Two browser tabs open revision 7. One saves while the other still holds its draft. Send the observed revision with the save so the server can recognise a stale write before it replaces newer text.

## Run the experiment

Save the example as `SessionOptimistic.java` and run `java SessionOptimistic.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;
import java.util.concurrent.atomic.AtomicInteger;

public class SessionOptimistic {
  static boolean append(AtomicInteger revision, int expected) {
    return revision.compareAndSet(expected, expected + 1);
  }

  public static void main(String[] args) {
    var actual1 = append(new AtomicInteger(7), 7);
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = append(new AtomicInteger(8), 7);
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
true
false
```

Revision seven advances to eight. A stale caller expecting seven cannot overwrite a record already at eight.

## Can a stale reply be retried with a fresh revision?

Both tabs read revision seven. A changes the destination city while B prepares a delivery estimate for the old city. Let A save first, then retry B's stale answer after refreshing only its revision.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
var revision = new AtomicInteger(7);
int a = revision.get(), b = revision.get();
System.out.println(append(revision, a));
System.out.println(append(revision, b));
int refreshed = revision.get();
System.out.println(refreshed + " " + append(revision, refreshed));
System.out.println(revision.get());
```

**Additional output**

```text
true
false
8 true
9
```

The first write advances to eight. The second expects seven and fails. Refreshing lets B write revision nine even though its estimate may still describe the old city. Revision comparison detects intervening edits but cannot judge answer relevance.

After a conflict, read intervening turns and recheck the city, item and question behind the reply. Recompute or branch on changed dependencies. Persist the message and revision increment together.

## Dated sources

- [Fork a chat from a selected turn](/blog/java-session-branch/)
- 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## Reflection

Have two threads update the same instance with the same expected revision. Only one should win. The other needs a fresh read before retrying.

## A question to consider

When could two messages be merged automatically after a conflict?
