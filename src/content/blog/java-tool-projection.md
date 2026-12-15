---
title: "Project a tool reply onto the fields needed for an answer"
description: "The tool delivered a banquet. The model ordered a side dish. A shipping question needs the parcel status. The service object also contains staff notes. Project known fields and preserve the distinction between absent and blank values."
pubDate: "2026-07-29"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Tool Calling"]
summaryZh: "工具回了一大包，模型其实只点了一小份。客户只问发货进度。服务端对象还含内部批注，直接序列化会扩大上下文。按输出契约挑字段，并区分缺失和空字符串。"
---

> Series date 2026-07-29. Written and first posted on 12 December 2026.

An order lookup can return a dozen fields when a customer reply needs only status and an arrival estimate. Build the tool response from those named fields so internal notes stay at the service boundary.

## Run the experiment

Save the example as `ToolProjection.java` and run `java ToolProjection.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class ToolProjection {
  static Map<String, String> project(Map<String, String> row) {
    var out = new LinkedHashMap<String, String>();
    for (String k : List.of("status", "eta")) if (row.containsKey(k)) out.put(k, row.get(k));
    return out;
  }

  public static void main(String[] args) {
    var actual1 = project(Map.of("status", "sent", "memo", "x"));
    if (!Objects.equals(actual1, Map.of("status", "sent")))
      throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = project(Map.of("eta", ""));
    if (!Objects.equals(actual2, Map.of("eta", ""))) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
{status=sent}
{eta=}
```

The memo never enters the first projection. An empty ETA remains present in the second, distinct from an absent field.

## Three new fields arrive upstream

A delivery tool originally returned status and arrival time. Its new version adds a warehouse note, a display color and an internal ID. Include an order without an estimate and test both additions and omissions.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
var base = Map.of("status","sent","eta","Friday");
var extended = new HashMap<>(base);
extended.putAll(Map.of("note","shelf 2","color","blue","internalId","k9"));
System.out.println(project(extended).equals(project(base)));
System.out.println(project(extended));
System.out.println(project(Map.of("status","waiting")));
System.out.println(project(Map.of("eta","")));
```

**Additional output**

```text
true
{status=sent, eta=Friday}
{status=waiting}
{eta=}
```

The projection survives new fields unchanged. The third row lacks an estimate and the fourth explicitly contains an empty string. Checking key presence preserves the distinction. Rendering either as delivery today would invent a promise.

Define display behavior for missing, blank and valid dates. Keep visual styling in the client. Validate allowed status values too, since a familiar key can still arrive with a paragraph of unexpected text.

## Dated sources

- [Project user-visible text from a session log](/blog/java-session-roles/)
- 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)
- 2026-07-28 · [MCP · The 2026-07-28 Specification](https://blog.modelcontextprotocol.io/posts/2026-07-28/)

## Reflection

Add a vendor debug field. The projection should remain identical. This regression test catches silent prompt growth after a server upgrade.

## A question to consider

Should the UI and the model share a projection contract?
