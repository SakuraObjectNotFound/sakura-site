---
title: "检测反复回到同一步的助手"
description: "模型可以合法地回到检索节点补资料。按节点统计访问次数，让第三次回访触发人工检查，并保留此前的查询词方便诊断。"
pubDate: "2026-12-11"
updatedDate: "2026-12-19"
tags: ["Java", "AI", "Agent Workflows"]
firstPublished: 2026-12-12
---

助手回到检索步骤补一份材料，很可能是正常行为。第三次、第四次又回来时，值班的人就需要看见这条来回走过的路径。用访问记录给停下交接的时机定个边界。

## Java 17 · `java WorkflowLoopLimit.java`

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

**输出**

```text
false
true
```

首次抵达加三次回访共四次。阈值按访问次数统计，测试里三个和四个元素覆盖了边界两侧。

## 参考资料

- [Java 17 · List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html)
- 版本背景 · 2026-12-03 · [Spring AI Agent · Type-safe agentic foundations](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement/)

## 读后有感

区分不断重复同一查询和每次找到新证据的四次检索。次数上限只是触发检查的信号，日志要让人看得出差异。

## 思考

达到访问上限时，应给审阅人看哪些中间结果？
