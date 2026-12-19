---
title: "Project user-visible text from a session log"
description: "A session log mixes assistant prose with tool diagnostics. Project explicitly supported public parts and keep newly introduced kinds out of the transcript by default."
pubDate: "2026-10-25"
updatedDate: "2026-12-19"
tags: ["Java", "AI", "Chat Sessions"]
summaryZh: "同一日志里可以同时出现助手正文和工具调试消息。以消息类型为投影条件，明确选择对用户展示的文本，新增类型默认留在内部。"
firstPublished: 2026-12-12
---

A conversation log holds the assistant’s reply alongside tool diagnostics. Decide which event types the reader may see while projecting the log, then pass the selected text to the renderer.

## Java 17 · `java SessionRoles.java`

```java
import java.util.*;

public class SessionRoles {
  static String visible(String kind, String body) {
    return Set.of("user.text", "assistant.text").contains(kind) ? body : "";
  }

  public static void main(String[] args) {
    var actual1 = visible("assistant.text", "Done");
    if (!Objects.equals(actual1, "Done")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = visible("tool.debug", "details");
    if (!Objects.equals(actual2, "")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

**Output**

```text
Done

```

Assistant text is projected while tool diagnostics yield no visible text. A real renderer must also escape its output.

## A public source link without a debug transcript

One lookup produces a question, a debug line, a tool result and an answer. Readers want a public source they can inspect. Associate a public reference with the answer and see which records survive rendering.

[Code and expected output](/downloads/sakura-java-labs-20261215.zip) · Add the following lines at the end of `main`.

```java
record Event(String id, String kind, String text) {}
var source = Map.of("m4", "guide-2");
for (var e : List.of(new Event("m1","user.text","When?"),
                     new Event("m2","tool.debug","trace"),
                     new Event("m3","tool.result","raw row"),
                     new Event("m4","assistant.text","Friday"))) {
    String body = visible(e.kind(), e.text());
    if (body.isEmpty()) continue;
    String ref = source.get(e.id());
    System.out.println(body + (ref == null ? "" : " [" + ref + "]"));
}
```

**Additional output**

```text
When?
Friday [guide-2]
```

The middle events leave the rendering path before references are attached. The fourth looks up a public guide by its own message ID. Another tool call inserted in the middle would shift array positions while leaving that association intact.

Filter the source table for the reader as well. Reuse the public view for transcript exports and test with a debug event between visible messages to check that the export matches the page.

## Dated sources

- [Project a tool reply onto the fields needed for an answer](/blog/java-tool-projection/)
- [Java 17 · Set](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Set.html)
- Release context · 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## Reflection

Insert a new media kind. Keeping unknown parts private makes compatibility predictable, but a new public renderer needs its own tests.

## A question to consider

How can a public transcript retain provenance for a tool result?
