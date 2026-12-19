---
title: "按完整轮次裁剪聊天窗口"
description: "截取最后几条消息容易把工具结果和发起它的问题拆散。先将消息归入有序且已完成的轮次，再取最后 k 轮。"
pubDate: "2026-10-24"
updatedDate: "2026-12-19"
tags: ["Java", "AI", "Chat Sessions"]
firstPublished: 2026-12-12
---

一问一答最好成对留下。窗口要缩小时，从最近一次完整往来向前取，能避免模型只看见一句答复，却猜不出用户当时问的是什么。

## Java 17 · `java SessionTurnWindow.java`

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

**输出**

```text
[q2, q3]
[]
```

三轮中取最后两轮得到 q2、q3。预算为零时，左右边界相同，得到有效的空窗口。

## 最近三轮，为什么只装得下最后一轮

聊天窗口想保留最近三轮，另外给历史消息留了十个词元单位。三轮开销依次为二、九、三。先从后往前保留连续对话，再把最后一轮换成一份超长附件摘要。

[完整代码与输出](/downloads/sakura-java-labs-20261215.zip) · 以下片段放在 `main` 末尾。

```java
var turns = List.of("first", "middle", "last");
for (int[] costs : new int[][]{{2,9,3}, {2,9,11}, {2,7,3}}) {
    int left = 10, keep = 0;
    for (int j = costs.length - 1; j >= 0 && costs[j] <= left; j--) {
        left -= costs[j];
        keep++;
    }
    System.out.println(tail(turns, keep) + " " + left);
}
```

**新增输出**

```text
[last] 7
[] 10
[middle, last] 0
```

第一组还剩七个单位，足以装下第一轮，但跳过中间一轮可能丢掉最后一轮所指的对象。第二组连末轮也放不下，空列表是提醒上层处理的信号。第三组刚好把两轮完整装入。

当前用户问题应提前单独留出空间。若上一轮超长，先尝试保留必要结论和来源，再重算整条请求。仍然超限时提示用户缩小附件或问题范围。

## 参考资料

- [控制多模态会话中的附件预算](/zh/blog/java-session-attachments/)
- [Java 17 · Math](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Math.html)
- 版本背景 · 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## 读后有感

将一轮含三次工具调用的对话作为一个测试项。窗口按轮次裁剪后仍要另算 token 数，避免单轮内容就超出模型上限。

## 思考

如何处理一轮对话就超过上下文预算的情况？
