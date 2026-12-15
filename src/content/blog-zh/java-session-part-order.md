---
title: "按原顺序渲染交错的消息片段"
description: "文字和工具结果穿插到场，别按身高重新排队。文本、图片占位符和后续文字可能属于同一条消息。逐段渲染可以保留指代关系；先收集所有文本再附图会改变阅读顺序。"
pubDate: "2026-10-31"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Chat Sessions"]
---

> 系列编排日期为 2026-10-31，实际撰写并上线于 2026-12-12。

一句说明、一个图片引用、再一句补充，是一条有顺序的回复。若先把所有文字拼完再附图片，补充说明就会出现在错误的一侧。保留片段的到达顺序再渲染。

## 运行实验

将示例保存为 `SessionPartOrder.java`，用 JDK 17 执行 `java SessionPartOrder.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class SessionPartOrder {
  static String render(List<String> parts) {
    return parts.stream()
        .map(p -> p.startsWith("img:") ? "[image]" : p)
        .collect(java.util.stream.Collectors.joining());
  }

  public static void main(String[] args) {
    var actual1 = render(List.of("See ", "img:1", " above"));
    if (!Objects.equals(actual1, "See [image] above"))
      throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = render(List.of("ok"));
    if (!Objects.equals(actual2, "ok")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
See [image] above
ok
```

遇到图片引用就写占位符，随后继续消费余下文字。输入顺序在每一步都得到保留。

## 参考资料

- 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## 读后有感

在一条消息中插入两张图以及各自的说明。对照真实渲染顺序比单独检查正文和图片数量更能发现错位。

## 思考

图片加载失败时，怎样保留前后文字的指代关系？
