---
title: "用版本号发现两个标签页同时写会话"
description: "左边标签页刚说完，右边已经抢着改结局。两个浏览器同时读到版本 7。第一个写入后推进版本，第二个需要重新读取。示例用原子变量模拟数据库里的带版本条件更新。"
pubDate: "2026-10-26"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Chat Sessions"]
---

> 系列编排日期为 2026-10-26，实际撰写并上线于 2026-12-12。

浏览器的两个标签页都打开了第 7 版会话。第一个标签已经保存，第二个还拿着原来的草稿。把读到的版本随保存请求带回去，服务器就能区分新修改和迟到的覆盖。

## 运行实验

将示例保存为 `SessionOptimistic.java`，用 JDK 17 执行 `java SessionOptimistic.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;
import java.util.concurrent.atomic.AtomicInteger;

public class SessionOptimistic {
  static boolean append(AtomicInteger revision, int expected) {
    return revision.compareAndSet(expected, expected + 1);
  }

  public static void main(String[] args) {
    var actual1 = append(new AtomicInteger(7), 7);
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = append(new AtomicInteger(8), 7);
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

版本正好为 7 的记录可推进到 8。实际已经为 8 时，不会替过期客户端覆写新内容。

## 参考资料

- 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## 读后有感

让两个线程都拿着同一个期望版本更新同一实例。只有一次应成功，失败的一方必须重新读取，不能盲目加一重试。

## 思考

更新冲突后，什么条件下能自动合并两条消息？
