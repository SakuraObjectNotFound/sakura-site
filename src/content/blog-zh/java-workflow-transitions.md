---
title: "为资料整理助手定义状态转换"
description: "搜集、起草和审核各自读取不同产物。把可达的下一状态写成显式表，遇到未知事件保留原状态并由调用方记录，便于重放。"
pubDate: "2026-12-04"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Agent Workflows"]
---

> 系列编排日期为 2026-12-04，实际撰写并上线于 2026-12-12。

## 背景与做法

Spring AI Agent 将子代理和工作流组织为显式步骤。这个练习只用 JDK 演示其中一个执行语义，可以直接拿已知输入做回归。

## 运行实验

将示例保存为 `WorkflowTransitions.java`，用 JDK 17 执行 `java WorkflowTransitions.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class WorkflowTransitions {
  static String step(String state, String event) {
    return switch (state + "/" + event) {
      case "collect/ready" -> "draft";
      case "draft/submit" -> "review";
      case "review/approve" -> "done";
      default -> state;
    };
  }

  public static void main(String[] args) {
    var actual1 = step("draft", "submit");
    if (!Objects.equals(actual1, "review")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = step("collect", "approve");
    if (!Objects.equals(actual2, "collect")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
review
collect
```

在草稿态提交会转入审核。采集态直接收到批准则保持原状，避免越过尚未生成的产物。

## 参考资料

- 2026-12-03 · [Spring AI Agent · Type-safe agentic foundations](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement/)

## 读后有感

对每个终态重放一次早先的事件。显式转换表便于数清哪些组合应保持原状，哪些组合要发出告警。

## 思考

未知事件应重试、留档还是终止工作流？
