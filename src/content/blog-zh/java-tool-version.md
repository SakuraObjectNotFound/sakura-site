---
title: "让模型按工具契约版本选处理器"
description: "报价接口升级后，旧参数的含义仍属于旧版本。把名字和版本组合为查找键，对未知组合返回明确结果，便于定位旧提示词。"
pubDate: "2026-07-08"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Tool Calling"]
---

> 系列编排日期为 2026-07-08，实际撰写并上线于 2026-12-12。

## 背景与做法

Spring AI 将工具执行组织在可组合的调用流程里。这里把其中一项契约抽成纯 Java 函数，以便在接真实工具之前单独验证。

## 运行实验

将示例保存为 `ToolVersion.java`，用 JDK 17 执行 `java ToolVersion.java`。两个样例在本地运行，断言失败时程序会报出实际值。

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

## 检查结果

```text
legacy
unsupported
```

quote:1 指向旧实现。版本 3 未注册，显式失败可以避免让新参数落到旧价格算法中。

## 参考资料

- 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)

## 读后有感

把一个旧版本请求重放到升级后的工具目录。记录被选中的处理器，比只记调用成功更能发现兼容性回退。

## 思考

什么条件下可以停用旧处理器？
