---
title: "为一次用户请求分配工具次数"
description: "查一次订单，助手到底可以敲几次门？搜索工具如果一直返回“换个词试试”，模型可能不断重问。把预算绑在用户轮次上，扣费点选在真正发出调用之前。"
pubDate: "2026-07-20"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Tool Calling"]
---

> 系列编排日期为 2026-07-20，实际撰写并上线于 2026-12-12。

两次工具调用几乎同时到达，而本轮只剩一个名额。如果“先读余额、稍后扣减”分两步走，两个调用方都可能看到 1。把领取这个名额写成一次原子操作。

## 运行实验

将示例保存为 `ToolBudget.java`，用 JDK 17 执行 `java ToolBudget.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;
import java.util.concurrent.atomic.AtomicInteger;

public class ToolBudget {
  static boolean reserve(AtomicInteger remaining) {
    return remaining.getAndUpdate(n -> n > 0 ? n - 1 : 0) > 0;
  }

  public static void main(String[] args) {
    var actual1 = reserve(new AtomicInteger(1));
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = reserve(new AtomicInteger(0));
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

原子更新返回修改前的值。因此最后一个名额可由一位调用者取得，后来的调用者看到零。

## 第一次超时，第二次重试还算次数吗

一次回答最多尝试两次外部查询。模型先给了格式不完整的请求，修好后发出一次查询却超时，接着重试成功，最后还想补查详情。把扣减动作放在哪一行会改变结局？

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
var left = new AtomicInteger(2);
for (String step : List.of("invalid","timeout","retry","details")) {
    if (step.equals("invalid")) {
        System.out.println("local " + left.get());
        continue;
    }
    boolean allowed = reserve(left);
    System.out.println(step + " " + allowed + " " + left.get());
}
```

**新增输出**

```text
local 2
timeout true 1
retry true 0
details false 0
```

本地校验拦下第一项，两个名额都在。已经发送的超时请求可能仍在上游执行，因此保留扣减。第二次尝试用完剩余名额，额外详情没有发出。若每次超时都退款，持续超时就能让循环一直跑下去。

这里限制的是外部尝试次数。还应给模型改参数的循环设步数上限，并给整轮设置截止时间。并行调用共用同一个请求预算，分别记下请求结果。

## 参考资料

- [把查询为空与服务超时分开回传](/zh/blog/java-tool-outcomes/)
- 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)

## 读后有感

让两个调用竞争最后一个名额。必须共享同一个计数器；每次回调都新建计数器会让预算在循环中反复重置。

## 思考

失败的工具调用应不应该消耗本轮预算？
