---
title: "按原顺序渲染交错的消息片段"
description: "文字和工具结果穿插到场，别按身高重新排队。文本、图片占位符和后续文字可能属于同一条消息。逐段渲染可以保留指代关系；先收集所有文本再附图会改变阅读顺序。"
pubDate: "2026-10-31"
updatedDate: 2026-12-15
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

## 第二张图加载失败，图注还跟得上吗

一条消息先给原图，再给局部放大图，最后一句请读者比较两者。网络先返回第二张图的错误，第一张稍后才到。试着把资源状态和内容顺序分开处理。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
var parts = List.of("Original ", "img:a", " Detail ", "img:b", " Compare.");
var state = new LinkedHashMap<String,String>();
state.put("img:b", "[detail unavailable]");
state.put("img:a", "[original ready]");
System.out.println(render(parts));
System.out.println(render(parts.stream().map(p -> state.getOrDefault(p, p)).toList()));
```

**新增输出**

```text
Original [image] Detail [image] Compare.
Original [original ready] Detail [detail unavailable] Compare.
```

第一行保留两个位置，却分不出哪个加载失败。第二行始终遍历原消息，用资源编号查最新状态。虽然 b 比 a 先完成，原图仍跟在第一段文字后，读者也知道缺的是局部放大图。

重试时只更新失败位置，给缺图留一段可读说明。若同一资源在一条消息里出现两次，让两个位置各自保存图注，加载状态则可以共享。

## 参考资料

- [从会话日志投影面向用户的文本](/zh/blog/java-session-roles/)
- 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## 读后有感

在一条消息中插入两张图以及各自的说明。对照真实渲染顺序比单独检查正文和图片数量更能发现错位。

## 思考

图片加载失败时，怎样保留前后文字的指代关系？
