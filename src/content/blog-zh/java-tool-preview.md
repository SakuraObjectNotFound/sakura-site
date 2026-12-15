---
title: "先预览模型建议的清单变更"
description: "助手说只改了一点点。把前后两张清单摊开看。用户想去掉一份牛奶。预览应复制原清单、只删除一次，再把差异交给用户，避免确认按钮出现前就改动购物车。"
pubDate: "2026-07-23"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Tool Calling"]
---

> 系列编排日期为 2026-07-23，实际撰写并上线于 2026-12-12。

模型建议从购物清单删掉一项。确认框打开时，读者既要看到它打算删什么，也要能按取消回到原清单。在副本上先算一步，便能同时看见这两个状态。

## 运行实验

将示例保存为 `ToolPreview.java`，用 JDK 17 执行 `java ToolPreview.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class ToolPreview {
  static List<String> preview(List<String> basket, String item) {
    var copy = new ArrayList<>(basket);
    copy.remove(item);
    return List.copyOf(copy);
  }

  public static void main(String[] args) {
    var actual1 = preview(List.of("milk", "milk"), "milk");
    if (!Objects.equals(actual1, List.of("milk"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = preview(List.of("tea"), "milk");
    if (!Objects.equals(actual2, List.of("tea"))) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
[milk]
[tea]
```

remove 以对象值为参数时只删第一次匹配。第二个例子找不到 milk，因此副本与输入内容相同。

## 参考资料

- 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)

## 读后有感

保存原始清单并在预览后打印它，再检查确认页面关闭时的状态。预览产生的内容应该适合直接丢弃。

## 思考

预览之后库存变化，用户批准的是哪一个版本？
