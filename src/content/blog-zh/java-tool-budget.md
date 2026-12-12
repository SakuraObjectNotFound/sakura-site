---
title: "为一次用户请求分配工具次数"
description: "搜索工具如果一直返回“换个词试试”，模型可能不断重问。把预算绑在用户轮次上，扣费点选在真正发出调用之前。"
pubDate: "2026-07-20"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Tool Calling"]
---

> 系列编排日期为 2026-07-20，实际撰写并上线于 2026-12-12。

## 背景与做法

Spring AI 将工具执行组织在可组合的调用流程里。这里把其中一项契约抽成纯 Java 函数，以便在接真实工具之前单独验证。

## 运行实验

将示例保存为 `ToolBudget.java`，用 JDK 17 执行 `java ToolBudget.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;
import java.util.concurrent.atomic.AtomicInteger;

public class ToolBudget {
  static boolean reserve(AtomicInteger remaining) {
    return remaining.getAndUpdate(n -> n > 0 ? n - 1 : 0) > 0;
  }

  public static void main(String[] args) {
    var actual1 = reserve(new AtomicInteger(1));
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = reserve(new AtomicInteger(0));
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
true
false
```

原子更新返回修改前的值。因此最后一个名额可由一位调用者取得，后来的调用者看到零。

## 参考资料

- 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)

## 读后有感

让两个调用竞争最后一个名额。必须共享同一个计数器；每次回调都新建计数器会让预算在循环中反复重置。

## 思考

失败的工具调用应不应该消耗本轮预算？
