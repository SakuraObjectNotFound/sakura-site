---
title: "Resume only unfinished generation turns"
description: "The answer took its bow before the disconnect. Does it owe us an encore? Refreshing the page can race with answer persistence. Inspect durable turn status and replay a completed result instead of paying for a second generation."
pubDate: "2026-10-28"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Chat Sessions"]
summaryZh: "断线前已经说了再见，重连后别再谢幕一次。用户刷新页面后，服务端可能已保存最终答案。先看持久化状态，为已完成轮次回放结果，避免重新付费生成同一条回复。"
---

> Series date 2026-10-28. Written and first posted on 12 December 2026.

When a phone loses its connection, generation may still be running or the final sentence may already be stored. Read the saved turn state before choosing whether to reattach or replay the finished answer.

## Run the experiment

Save the example as `SessionResume.java` and run `java SessionResume.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class SessionResume {
  static String resume(String status) {
    return switch (status) {
      case "complete" -> "replay";
      case "running" -> "attach";
      case "failed" -> "show-error";
      default -> "inspect";
    };
  }

  public static void main(String[] args) {
    var actual1 = resume("complete");
    if (!Objects.equals(actual1, "replay")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = resume("running");
    if (!Objects.equals(actual2, "attach")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
replay
attach
```

Complete replays stored output. Running attempts to reattach to the producer that already owns the turn.

## Dated sources

- 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## Reflection

If a crashed process leaves a running flag behind, attach needs a lost-owner policy. Test lease expiry or heartbeat failure before relying on recovery.

## A question to consider

How would you distinguish a stopped producer from a quiet one?
