---
title: "给会话摘要标明覆盖的消息范围"
description: "摘要已经涵盖前十条事件。构造下一轮提示时只附上序号更大的原始事件，避免同一轮既以摘要出现又以原文重复。"
pubDate: "2026-10-27"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Chat Sessions"]
---

> 系列编排日期为 2026-10-27，实际撰写并上线于 2026-12-12。

## 背景与做法

Spring AI 的 RC1 通信介绍了消息部件与会话记忆。下面单独验证应用自己承担的一项会话规则，便于在更换存储或 SDK 后保留相同的用户行为。

## 运行实验

将示例保存为 `SessionSummaryRange.java`，用 JDK 17 执行 `java SessionSummaryRange.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class SessionSummaryRange {
  static List<Integer> suffix(int watermark, List<Integer> ordered) {
    return ordered.stream().filter(i -> i > watermark).toList();
  }

  public static void main(String[] args) {
    var actual1 = suffix(10, List.of(9, 10, 11));
    if (!Objects.equals(actual1, List.of(11))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = suffix(10, List.of(10));
    if (!Objects.equals(actual2, List.of())) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
[11]
[]
```

截止点 10 本身已被摘要覆盖，因此只保留 11。第二例没有原文尾部可以追加。

## 参考资料

- 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## 读后有感

在摘要生成期间再写入一条消息。摘要的截止序号应来自生成时读取的快照，否则下一次提示可能直接跳过新消息。

## 思考

重新生成摘要时，怎样验证覆盖区间连续？
