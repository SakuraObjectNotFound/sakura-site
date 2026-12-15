---
title: "Report a partial workflow result accurately"
description: "What does an honest receipt for a half-finished job look like? A research run may finish two sections and lack evidence for a third. Report expected sections without artefacts. An empty list still leaves content quality to be checked."
pubDate: "2026-12-12"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Agent Workflows"]
summaryZh: "做完七成，怎样写一封不让人误会的回执？研究助手可能写完两节却漏了一节的资料。将预期章节与实际产物相减，给用户显示缺失清单；列表为空时仍需另做内容验收。"
---

> Series date 2026-12-12. Written and first posted on 12 December 2026.

The cost section is written and the risk section is empty. A generic completion message leaves the reader guessing what can be used. Compare the promised sections with the actual text and name the missing work.

## Run the experiment

Save the example as `WorkflowTerminalReport.java` and run `java WorkflowTerminalReport.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class WorkflowTerminalReport {
  static List<String> outstanding(List<String> planned, Map<String, String> outputs) {
    return planned.stream().filter(k -> outputs.getOrDefault(k, "").isBlank()).toList();
  }

  public static void main(String[] args) {
    var actual1 = outstanding(List.of("cost", "risk"), Map.of("cost", "ok"));
    if (!Objects.equals(actual1, List.of("risk"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = outstanding(List.of("risk"), Map.of("risk", " "));
    if (!Objects.equals(actual2, List.of("risk"))) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
[risk]
[risk]
```

With only cost populated, risk remains outstanding. A present key containing whitespace is still missing usable content.

## Dated sources

- 2026-12-03 · [Spring AI Agent · Type-safe agentic foundations](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement/)

## Reflection

Save a section containing whitespace. Key presence alone does not establish a usable artefact. Publication still needs evidence and review checks.

## A question to consider

How would readers identify the final version after missing sections arrive?
