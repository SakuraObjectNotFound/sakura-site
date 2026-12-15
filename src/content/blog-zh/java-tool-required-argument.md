---
title: "在调用查询工具前校验订单编号"
description: "订单号多了个尾巴，先别让查询服务白跑一趟。查询工具约定编号是大写 O 加六位 ASCII 数字。把缺位、空格和随手补的前缀挡在执行端，避免模糊查询命中另一张订单。"
pubDate: "2026-07-05"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Tool Calling"]
---

> 系列编排日期为 2026-07-05，实际撰写并上线于 2026-12-12。

订单号末尾是 17，用户也可能恰好输入 17 表示数量。让查询工具只接收系统约定的完整编号，既保存前导零，也给缺少上下文的输入留下追问机会。

## 运行实验

将示例保存为 `ToolRequiredArgument.java`，用 JDK 17 执行 `java ToolRequiredArgument.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class ToolRequiredArgument {
  static boolean validOrder(String id) {
    return id != null && id.matches("O[0-9]{6}");
  }

  public static void main(String[] args) {
    var actual1 = validOrder("O000017");
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = validOrder("17");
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

O000017 保留了编号的前导零。只给 17 时不能确定应该把它解释成编号、数量还是页码。

## 参考资料

- 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)

## 读后有感

加入前导零、全角数字和字母小写的样本。哪些属于输入错误，哪些应由显式的用户界面规范化？

## 思考

格式正确但不存在的订单，应由哪一层解释？
