---
title: "Find a gap in a session replay"
description: "Messages one, two and four are here. Anyone seen three? Resume from the last acknowledged event. Stop at the first sequence gap and fetch the missing range from durable storage before assembling the reply."
pubDate: "2026-10-25"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Chat Sessions"]
summaryZh: "第一、二、四条消息都在，第三条去哪儿了？发出的消息有连续序号。重连时从上次确认的位置开始，只要序号跳跃就暂停拼接，向持久化日志补读缺失段。"
---

> Series date 2026-10-25. Written and first posted on 12 December 2026.

The screen last displayed event 3. After reconnecting it receives 4 and then 6. The missing event is 5. Its number gives the client a precise place to resume.

## Run the experiment

Save the example as `SessionSequence.java` and run `java SessionSequence.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class SessionSequence {
  static int gap(int last, List<Integer> seq) {
    for (int value : seq) {
      if (value != last + 1) return last + 1;
      last = value;
    }
    return -1;
  }

  public static void main(String[] args) {
    var actual1 = gap(3, List.of(4, 6));
    if (!Objects.equals(actual1, 5)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = gap(3, List.of(4, 5));
    if (!Objects.equals(actual2, -1)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
5
-1
```

After three, four is valid but six skips five. A continuous sequence returns the no-gap marker.

## Dated sources

- 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## Reflection

Try a duplicate as well as a missing event. This example pauses on any discontinuity. A production consumer can recognise acknowledged retries by event ID.

## A question to consider

Which confirmed text should remain visible if replay repair fails?
