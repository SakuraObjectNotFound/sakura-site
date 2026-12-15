---
title: "给列表工具生成下一页游标"
description: "翻到下一页前，给最后一条记录夹张书签。让模型先读一小页。数据集在查询期间固定时，可以用偏移量演示续页；真实的变化列表应改用排序键和快照。"
pubDate: "2026-07-17"
updatedDate: 2026-12-15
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

## 第一页读完，列表少了一条

列表按编号升序排列，每页两条。读完 A、B 后，A 被移出列表。第二次请求仍然从偏移量二开始，C 还会露脸吗？把固定偏移和从最后一个编号继续的结果摆在一起。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
var original = List.of("A","B","C","D","E");
int offset = nextOffset(0, 2, original.size());
var changed = List.of("B","C","D","E");
String last = original.get(offset - 1);
System.out.println(changed.stream().skip(offset).limit(2).toList());
System.out.println(changed.stream().filter(id -> id.compareTo(last) > 0).limit(2).toList());
System.out.println(nextOffset(offset, 2, changed.size()));
```

**新增输出**

```text
[D, E]
[C, D]
-1
```

删除 A 后，C 已经从第三个位置前移到第二个。偏移量二让客户端跳过 B 和 C，随后还收到结束标记。按编号从 B 之后继续，C 仍能出现。这里依赖编号唯一且顺序稳定。

静态导出可以固定快照后使用偏移量。动态列表使用续页标记时，还要绑定原查询的筛选条件和排序方式。读者切换筛选条件就从第一页重新开始。

## 参考资料

- [为同分检索结果指定稳定顺序](/zh/blog/java-embedding-tie-order/)
- 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)

## 读后有感

尝试总数恰好等于页长的列表。如果返回了下一页，就会多触发一次查询工具，还可能进入无效的重试循环。

## 思考

翻页过程中插入一条记录，会怎样影响偏移量？
