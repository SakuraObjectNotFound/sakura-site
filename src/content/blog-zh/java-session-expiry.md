---
title: "精确测试会话记忆的到期边界"
description: "将当前时间作为参数传入，便于复现到期前一秒与恰好到期的区别。在应用读取层使用同一规则，缓存清理可以稍后执行。"
pubDate: "2026-10-29"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Chat Sessions"]
---

> 系列编排日期为 2026-10-29，实际撰写并上线于 2026-12-12。

## 背景与做法

Spring AI 的 RC1 通信介绍了消息部件与会话记忆。下面单独验证应用自己承担的一项会话规则，便于在更换存储或 SDK 后保留相同的用户行为。

## 运行实验

将示例保存为 `SessionExpiry.java`，用 JDK 17 执行 `java SessionExpiry.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class SessionExpiry {
  static boolean live(long expires, long now) {
    return now < expires;
  }

  public static void main(String[] args) {
    var actual1 = live(100, 99);
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = live(100, 100);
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

99 早于 100，仍可读取。到达 100 的同一刻即失效，边界只由一个比较决定。

## 参考资料

- 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## 读后有感

把两台机器的时钟分别拨快和拨慢。决定到期的一方应使用可信的服务端时间，测试则注入固定时刻。

## 思考

用户在到期前开始、到期后结束的一轮对话如何处理？
