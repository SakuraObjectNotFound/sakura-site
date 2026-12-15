---
title: "Route a tool request by contract version"
description: "Two handlers volunteer. Check which contract each one signed. After a quote API changes, old arguments still belong to the old contract. Look up a handler by name and version together so an outdated prompt is observable."
pubDate: "2026-07-08"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Tool Calling"]
summaryZh: "两个版本都举手说能处理，先核对工具契约。报价接口升级后，旧参数的含义仍属于旧版本。把名字和版本组合为查找键，对未知组合返回明确结果，便于定位旧提示词。"
---

> Series date 2026-07-08. Written and first posted on 12 December 2026.

A pricing tool has a new contract while older requests are still being replayed. Dispatch by name and version together so an old set of arguments reaches the implementation that originally understood it.

## Run the experiment

Save the example as `ToolVersion.java` and run `java ToolVersion.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class ToolVersion {
  static String handler(String name, int version) {
    return Map.of("quote:1", "legacy", "quote:2", "current")
        .getOrDefault(name + ":" + version, "unsupported");
  }

  public static void main(String[] args) {
    var actual1 = handler("quote", 1);
    if (!Objects.equals(actual1, "legacy")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = handler("quote", 3);
    if (!Objects.equals(actual2, "unsupported")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
legacy
unsupported
```

Version one resolves to the legacy handler. An unregistered third version must not fall through to an old pricing algorithm.

## Dated sources

- 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)

## Reflection

Replay a version-one request after an upgrade. Logging the selected handler reveals compatibility regressions that a success counter misses.

## A question to consider

What evidence would justify retiring the old handler?
