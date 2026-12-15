---
title: "Route a tool request by contract version"
description: "Two handlers volunteer. Check which contract each one signed. After a quote API changes, old arguments still belong to the old contract. Look up a handler by name and version together so an outdated prompt is observable."
pubDate: "2026-07-08"
updatedDate: 2026-12-15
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

## No live calls, one old job still waiting

Live quote traffic has moved to version two and the team is ready to retire version one. A delayed request created yesterday is still waiting. Pass both live and pending work through the same routing table.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
var live = List.of(2,2,2);
var delayed = List.of(1,2,3);
for (var queue : List.of(live, delayed)) {
    var counts = new TreeMap<String,Integer>();
    for (int v : queue) counts.merge(handler("quote", v), 1, Integer::sum);
    System.out.println(counts);
}
System.out.println(handler("quote", 1).equals(handler("quote", 2)));
```

**Additional output**

```text
{current=3}
{current=1, legacy=1, unsupported=1}
false
```

Only the current handler appears in live traffic. Pending work still needs the legacy handler and includes an unknown version. The final comparison confirms distinct entry points. Redirecting an old job blindly could change units, defaults or required fields.

Check retention for delayed jobs, retries and historical replay before retirement. Test migrated inputs and responses with saved old requests, and define an explicit error path for unknown versions before scheduling removal.

## Dated sources

- [Give a ticket classifier a closed vocabulary](/blog/java-ticket-label/)
- 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)

## Reflection

Replay a version-one request after an upgrade. Logging the selected handler reveals compatibility regressions that a success counter misses.

## A question to consider

What evidence would justify retiring the old handler?
