---
title: "给列表工具生成下一页游标"
description: "翻到下一页前，给最后一条记录夹张书签。让模型先读一小页。数据集在查询期间固定时，可以用偏移量演示续页；真实的变化列表应改用排序键和快照。"
pubDate: "2026-07-17"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Tool Calling"]
---

> 系列编排日期为 2026-07-17，实际撰写并上线于 2026-12-12。

五条记录每页看三条，拿到第一页时还可以继续查。最后一页只有两条，工具要明确告诉调用方已经读完，否则一个勤快的助手可能会一直翻空页。

## 运行实验

将示例保存为 `ToolPagination.java`，用 JDK 17 执行 `java ToolPagination.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class ToolPagination {
  static int nextOffset(int start, int page, int total) {
    if (start < 0 || page < 1 || total < 0) throw new IllegalArgumentException();
    long end = (long) start + page;
    return end < total ? (int) end : -1;
  }

  public static void main(String[] args) {
    var actual1 = nextOffset(0, 3, 5);
    if (!Objects.equals(actual1, 3)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = nextOffset(3, 3, 5);
    if (!Objects.equals(actual2, -1)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
3
-1
```

五条记录以每页三条读取，第一页后从偏移 3 继续。第二页结束后返回终止标记。

## 参考资料

- 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)

## 读后有感

尝试总数恰好等于页长的列表。如果返回了下一页，就会多触发一次查询工具，还可能进入无效的重试循环。

## 思考

翻页过程中插入一条记录，会怎样影响偏移量？
