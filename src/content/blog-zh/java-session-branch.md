---
title: "从指定轮次复制一个会话分支"
description: "想从第三轮重来，第四轮的剧透怎么办？编辑早先的问题时，复制分叉点之前的历史。让两条分支共享不可变的历史内容，并为后续消息使用不同的分支 ID。"
pubDate: "2026-10-30"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Chat Sessions"]
---

> 系列编排日期为 2026-10-30，实际撰写并上线于 2026-12-12。

用户回头改了第二句提问，希望看看另一种答案。新分支应该继承第一轮，但旧答案还得留在原来的对话里。先用三条短消息画出分叉点，再写复制范围。

## 运行实验

将示例保存为 `SessionBranch.java`，用 JDK 17 执行 `java SessionBranch.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class SessionBranch {
  static List<String> prefix(List<String> turns, int editedIndex) {
    return List.copyOf(turns.subList(0, editedIndex));
  }

  public static void main(String[] args) {
    var actual1 = prefix(List.of("a", "b", "c"), 1);
    if (!Objects.equals(actual1, List.of("a"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = prefix(List.of("a"), 0);
    if (!Objects.equals(actual2, List.of())) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
[a]
[]
```

编辑下标 1 的消息只复制下标 0。复制不可变列表，后续操作不能经由这个列表修改旧分支。

## 参考资料

- 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## 读后有感

从第一轮分叉时前缀应为空。若用户希望连正在编辑的消息也带入，则需要清楚区分复制旧内容和保存新内容两个动作。

## 思考

分支中的删除应如何影响原始对话？
