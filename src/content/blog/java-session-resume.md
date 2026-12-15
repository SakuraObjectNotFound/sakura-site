---
title: "Resume only unfinished generation turns"
description: "The answer took its bow before the disconnect. Does it owe us an encore? Refreshing the page can race with answer persistence. Inspect durable turn status and replay a completed result instead of paying for a second generation."
pubDate: "2026-10-28"
updatedDate: 2026-12-15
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

## How long should a reconnect wait?

A reconnect finds a stored running state. One heartbeat is fresh and another is twenty seconds old. Add a sample observation window and see when the client should ask for progress.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
long now = 120, grace = 15;
for (String status : List.of("running", "complete", "failed")) {
    for (long last : new long[]{118,100}) {
        String action = resume(status);
        if (action.equals("attach") && now - last > grace) action = "inspect";
        System.out.println(status + " " + (now - last) + " " + action);
    }
}
```

**Additional output**

```text
running 2 attach
running 20 inspect
complete 2 replay
complete 20 replay
failed 2 show-error
failed 20 show-error
```

Only a stale heartbeat on a running turn triggers inspection. Completed turns can be replayed and failed turns have an explicit outcome. Twenty seconds of silence could reflect a paused connection or slow work. Regenerating on silence alone can leave two competing replies.

Use the turn ID to check the last event, job state and saved terminal marker. Choose the observation window from heartbeat cadence and delays. Fifteen seconds simply separates these two cases.

## Dated sources

- [Find a gap in a session replay](/blog/java-session-sequence/)
- 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## Reflection

If a crashed process leaves a running flag behind, attach needs a lost-owner policy. Test lease expiry or heartbeat failure before relying on recovery.

## A question to consider

How would you distinguish a stopped producer from a quiet one?
