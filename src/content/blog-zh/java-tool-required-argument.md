---
title: "在调用查询工具前校验订单编号"
description: "订单号多了个尾巴，先别让查询服务白跑一趟。查询工具约定编号是大写 O 加六位 ASCII 数字。把缺位、空格和随手补的前缀挡在执行端，避免模糊查询命中另一张订单。"
pubDate: "2026-07-05"
updatedDate: 2026-12-15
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

## 一张订单号从输入框走到查询结果

把五条输入交给一个假的订单目录。里面只有 `O000123`，开头是大写字母 O。保留前导零、大小写、全角数字和空格，看看哪些输入真的走到了查询步骤。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
var catalog = Set.of("O000123");
int calls = 0;
for (String id : List.of("O000123","O000124","o000123","O０００１２３"," O000123 ")) {
    if (!validOrder(id)) {
        System.out.println("format");
        continue;
    }
    calls++;
    System.out.println(catalog.contains(id) ? "found" : "missing");
}
System.out.println(calls);
```

**新增输出**

```text
found
missing
format
format
format
2
```

六位数字允许以零开头。第二条格式完全合格，目录里却没有这张单。后三条分别违反大写前缀、半角数字和完整匹配的要求。总共只查询两次，格式问题可以在输入阶段立刻反馈。

订单号全程按字符串保存。若产品允许清理粘贴带来的首尾空格，就在入口明确处理并展示清理后的值。真实查询仍需限定在当前用户可见的订单内。

## 参考资料

- [把查询为空与服务超时分开回传](/zh/blog/java-tool-outcomes/)
- 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)

## 读后有感

加入前导零、全角数字和字母小写的样本。哪些属于输入错误，哪些应由显式的用户界面规范化？

## 思考

格式正确但不存在的订单，应由哪一层解释？
