---
title: "按工单阶段缩小模型的工具目录"
description: "草稿阶段只需要查询库存。确认阶段才把预订工具加入候选列表，执行端还要根据真实会话重新检查权限。"
pubDate: "2026-07-02"
updatedDate: "2026-12-19"
tags: ["Java", "AI", "Tool Calling"]
firstPublished: 2026-12-12
---

顾客还在打听库存时，就把“预订”放进可用工具清单，会让模型过早拥有下一步选择。先写出询问和确认两个阶段各自允许什么，再从当前工单生成目录。

## Java 17 · `java ToolCatalog.java`

```java
import java.util.*;

public class ToolCatalog {
  static List<String> tools(boolean confirmed) {
    return confirmed ? List.of("stock", "reserve") : List.of("stock");
  }

  public static void main(String[] args) {
    var actual1 = tools(false);
    if (!Objects.equals(actual1, List.of("stock"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = tools(true);
    if (!Objects.equals(actual2, List.of("stock", "reserve")))
      throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

**输出**

```text
[stock]
[stock, reserve]
```

同一份库存工具在两个阶段都可用。预订只随确认状态出现，所以前端可以直接据此展示下一步。

## 工具列表发出去后，用户撤回了确认

用户刚同意预留库存，模型拿到两个可用工具。请求还在队列里，用户又取消了这一步。保留旧目录，模拟执行时重新读取状态，看看查询库存和预留库存会有什么不同。

[完整代码与输出](/downloads/sakura-java-labs-20261215.zip) · 以下片段放在 `main` 末尾。

```java
var offered = tools(true);
var current = tools(false);
for (String request : List.of("stock","reserve","ship")) {
    boolean listed = offered.contains(request);
    boolean eligible = listed && current.contains(request);
    System.out.println(request + " " + listed + " " + eligible);
}
```

**新增输出**

```text
stock true true
reserve true false
ship false false
```

库存查询在两个阶段都存在。预留工具在旧目录中可见，执行时已经退出。发货工具从来没有提供过。只检查生成时的目录会漏掉中途撤销，只检查工具名是否存在也无法判断这张工单走到了哪一步。

把工单版本、确认的具体参数和发起人一起带到执行端复核。检查后若状态仍可能并发改变，让实际更新也带版本条件，失败就返回新预览。

## 参考资料

- [让工具确认绑定到具体参数](/zh/blog/java-session-approval/)
- [Java 17 · List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html)
- 版本背景 · 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)

## 读后有感

对同一工单分别创建草稿和已确认会话。目录改变后，旧页面上缓存的工具定义需要何时刷新？

## 思考

用户确认后又撤销，旧工具请求还应执行吗？
