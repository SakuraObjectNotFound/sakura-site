---
title: "按 Unicode 码点截短工具摘要"
description: "订单备注含表情时，按 char 截断可能留下半个代理对。用码点计数限制预览；组合字形和模型 token 仍有各自的计数规则。"
pubDate: "2026-07-31"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Tool Calling"]
---

> 系列编排日期为 2026-07-31，实际撰写并上线于 2026-12-12。

## 背景与做法

Spring AI 将工具执行组织在可组合的调用流程里。这里把其中一项契约抽成纯 Java 函数，以便在接真实工具之前单独验证。

## 运行实验

将示例保存为 `ToolTruncate.java`，用 JDK 17 执行 `java ToolTruncate.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class ToolTruncate {
  static String preview(String s, int cap) {
    if (cap < 0) throw new IllegalArgumentException();
    int n = Math.min(cap, s.codePointCount(0, s.length()));
    return s.substring(0, s.offsetByCodePoints(0, n));
  }

  public static void main(String[] args) {
    var actual1 = preview("A🌸B", 2);
    if (!Objects.equals(actual1, "A🌸")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = preview("abc", 0);
    if (!Objects.equals(actual2, "")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
A🌸

```

先计算目标码点对应的 UTF-16 下标，再截取前缀。上限为零时自然得到空预览。

## 参考资料

- 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)
- 2026-07-28 · [MCP · The 2026-07-28 Specification](https://blog.modelcontextprotocol.io/posts/2026-07-28/)

## 读后有感

用带肤色修饰符的表情再试一次。若产品要求预览里每个可见字形都完整，需要把计数单位改成字素簇。

## 思考

模型输入上限以 token 计时，应在哪里重新度量？
