---
title: "Expose a stage-specific tool catalogue"
description: "The ticket is still a draft. Which tools should stay in the drawer? A draft order needs stock lookup. Offer reservation only after confirmation, and check the actual session's authority again at execution time."
pubDate: "2026-07-02"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Tool Calling"]
summaryZh: "工单还在起草，先把提交按钮收进抽屉。草稿阶段只需要查询库存。确认阶段才把预订工具加入候选列表，执行端还要根据真实会话重新检查权限。"
---

> Series date 2026-07-02. Written and first posted on 12 December 2026.

A customer is still asking about availability. If reservation is already in the tool list, the model sees an action intended for a later stage. Build the list from the ticket’s current state and test the enquiry and confirmation stages separately.

## Run the experiment

Save the example as `ToolCatalog.java` and run `java ToolCatalog.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class ToolCatalog {
  static List<String> tools(boolean confirmed) {
    return confirmed ? List.of("stock", "reserve") : List.of("stock");
  }

  public static void main(String[] args) {
    var actual1 = tools(false);
    if (!Objects.equals(actual1, List.of("stock"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = tools(true);
    if (!Objects.equals(actual2, List.of("stock", "reserve")))
      throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
[stock]
[stock, reserve]
```

Stock lookup is present in both catalogues. The reservation action appears only in the confirmed stage.

## Dated sources

- 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)

## Reflection

Open a draft and a confirmed session for the same order. When should an older page refresh its cached catalogue?

## A question to consider

What happens to an outstanding tool request after confirmation is withdrawn?
