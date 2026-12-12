---
title: "按完整轮次裁剪聊天窗口"
description: "截取最后几条消息容易把工具结果和发起它的问题拆散。先将消息归入有序且已完成的轮次，再取最后 k 轮。"
pubDate: "2026-10-24"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Chat Sessions"]
---

> 系列编排日期为 2026-10-24，实际撰写并上线于 2026-12-12。

## 背景与做法

Spring AI 的 RC1 通信介绍了消息部件与会话记忆。下面单独验证应用自己承担的一项会话规则，便于在更换存储或 SDK 后保留相同的用户行为。

## 运行实验

将示例保存为 `SessionTurnWindow.java`，用 JDK 17 执行 `java SessionTurnWindow.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class SessionTurnWindow {
  static List<String> tail(List<String> turns, int k) {
    if (k < 0) throw new IllegalArgumentException();
    return List.copyOf(turns.subList(Math.max(0, turns.size() - k), turns.size()));
  }

  public static void main(String[] args) {
    var actual1 = tail(List.of("q1", "q2", "q3"), 2);
    if (!Objects.equals(actual1, List.of("q2", "q3")))
      throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = tail(List.of("q1"), 0);
    if (!Objects.equals(actual2, List.of())) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
[q2, q3]
[]
```

三轮中取最后两轮得到 q2、q3。预算为零时，左右边界相同，得到有效的空窗口。

## 参考资料

- 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## 读后有感

将一轮含三次工具调用的对话作为一个测试项。窗口按轮次裁剪后仍要另算 token 数，避免单轮内容就超出模型上限。

## 思考

如何处理一轮对话就超过上下文预算的情况？
