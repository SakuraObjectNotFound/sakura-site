---
title: "检测反复回到同一步的助手"
description: "模型可以合法地回到检索节点补资料。按节点统计访问次数，让第三次回访触发人工检查，并保留此前的查询词方便诊断。"
pubDate: "2026-12-11"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Agent Workflows"]
---

> 系列编排日期为 2026-12-11，实际撰写并上线于 2026-12-12。

## 背景与做法

Spring AI Agent 将子代理和工作流组织为显式步骤。这个练习只用 JDK 演示其中一个执行语义，可以直接拿已知输入做回归。

## 运行实验

将示例保存为 `WorkflowLoopLimit.java`，用 JDK 17 执行 `java WorkflowLoopLimit.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class WorkflowLoopLimit {
  static boolean inspect(List<String> history, String node) {
    return Collections.frequency(history, node) >= 4;
  }

  public static void main(String[] args) {
    var actual1 = inspect(List.of("find", "find", "find"), "find");
    if (!Objects.equals(actual1, false)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = inspect(List.of("find", "find", "find", "find"), "find");
    if (!Objects.equals(actual2, true)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
false
true
```

首次抵达加三次回访共四次。阈值按访问次数统计，测试里三个和四个元素覆盖了边界两侧。

## 参考资料

- 2026-12-03 · [Spring AI Agent · Type-safe agentic foundations](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement/)

## 读后有感

区分不断重复同一查询和每次找到新证据的四次检索。次数上限只是触发检查的信号，日志要让人看得出差异。

## 思考

达到访问上限时，应给审阅人看哪些中间结果？
