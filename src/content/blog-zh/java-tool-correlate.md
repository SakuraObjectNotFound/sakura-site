---
title: "把乱序返回的工具结果放回正确位置"
description: "同时查余额和运费时，回包顺序取决于网络。按发出时的调用 ID 重排；缺少响应应留下待处理标记。生产中为每轮生成唯一 ID。"
pubDate: "2026-07-11"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Tool Calling"]
---

> 系列编排日期为 2026-07-11，实际撰写并上线于 2026-12-12。

## 背景与做法

Spring AI 将工具执行组织在可组合的调用流程里。这里把其中一项契约抽成纯 Java 函数，以便在接真实工具之前单独验证。

## 运行实验

将示例保存为 `ToolCorrelate.java`，用 JDK 17 执行 `java ToolCorrelate.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class ToolCorrelate {
  static List<String> ordered(List<String> ids, Map<String, String> replies) {
    return ids.stream().map(id -> replies.getOrDefault(id, "PENDING")).toList();
  }

  public static void main(String[] args) {
    var actual1 = ordered(List.of("b", "a"), Map.of("a", "x", "b", "y"));
    if (!Objects.equals(actual1, List.of("y", "x"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = ordered(List.of("c"), Map.of());
    if (!Objects.equals(actual2, List.of("PENDING")))
      throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
[y, x]
[PENDING]
```

输入 ID 规定 b 在 a 前面，因此先输出 y。缺少 c 的返回包时留下 PENDING 而非挪用其他结果。

## 参考资料

- 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)

## 读后有感

交换两个工具的完成时间。最终提示应当相同，只有耗时记录会改变。把缺失结果当空串会让这个验收变得困难。

## 思考

如果两个工具结果引用了同一个调用 ID，该怎么呈现？
