---
title: "用事件序号识别会话回放的缺口"
description: "第一、二、四条消息都在，第三条去哪儿了？发出的消息有连续序号。重连时从上次确认的位置开始，只要序号跳跃就暂停拼接，向持久化日志补读缺失段。"
pubDate: "2026-10-25"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Chat Sessions"]
---

> 系列编排日期为 2026-10-25，实际撰写并上线于 2026-12-12。

屏幕最后显示到第 3 条事件。重连后收到 4，下一条却是 6。此时最有用的信息是缺少 5，知道它的编号，客户端就能向服务端要求补回确定的一段。

## 运行实验

将示例保存为 `SessionSequence.java`，用 JDK 17 执行 `java SessionSequence.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class SessionSequence {
  static int gap(int last, List<Integer> seq) {
    for (int value : seq) {
      if (value != last + 1) return last + 1;
      last = value;
    }
    return -1;
  }

  public static void main(String[] args) {
    var actual1 = gap(3, List.of(4, 6));
    if (!Objects.equals(actual1, 5)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = gap(3, List.of(4, 5));
    if (!Objects.equals(actual2, -1)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
5
-1
```

从上次序号 3 开始，4 合法；随后直接出现 6，所以应补序号 5。连续序列返回无缺口标记。

## 参考资料

- 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## 读后有感

分别送入重复事件和真正的缺口。此处把非连续都作为暂停信号，生产实现可以依据事件 ID 单独消化已确认的重送。

## 思考

补读失败时，应向读者显示哪些已经确认的文字？
