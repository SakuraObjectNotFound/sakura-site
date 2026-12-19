---
title: "从指定轮次复制一个会话分支"
description: "编辑早先的问题时，复制分叉点之前的历史。让两条分支共享不可变的历史内容，并为后续消息使用不同的分支 ID。"
pubDate: "2026-10-30"
updatedDate: "2026-12-19"
tags: ["Java", "AI", "Chat Sessions"]
firstPublished: 2026-12-12
---

用户回头改了第二句提问，希望看看另一种答案。新分支应该继承第一轮，但旧答案还得留在原来的对话里。先用三条短消息画出分叉点，再写复制范围。

## Java 17 · `java SessionBranch.java`

```java
import java.util.*;

public class SessionBranch {
  static List<String> prefix(List<String> turns, int editedIndex) {
    return List.copyOf(turns.subList(0, editedIndex));
  }

  public static void main(String[] args) {
    var actual1 = prefix(List.of("a", "b", "c"), 1);
    if (!Objects.equals(actual1, List.of("a"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = prefix(List.of("a"), 0);
    if (!Objects.equals(actual2, List.of())) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

**输出**

```text
[a]
[]
```

编辑下标 1 的消息只复制下标 0。复制不可变列表，后续操作不能经由这个列表修改旧分支。

## 改写第二轮后，旧回答该去哪儿

用户先选城市，再问交通，最后问车费。现在把第二轮改成步行路线。让新分支从同一座城市出发，观察旧车费和刚刚改写的路线会不会互相污染。

[完整代码与输出](/downloads/sakura-java-labs-20261215.zip) · 以下片段放在 `main` 末尾。

```java
var history = new ArrayList<>(List.of("city","bus","fare"));
var fork = new ArrayList<>(prefix(history, 1));
fork.add("walk");
System.out.println(history);
System.out.println(fork);
history.remove(2);
System.out.println(fork);
System.out.println(prefix(history, 0));
```

**新增输出**

```text
[city, bus, fare]
[city, walk]
[city, walk]
[]
```

下标一那轮会被替换，所以前缀只复制下标零。旧车费依赖公交问题，沿用它会让步行路线莫名其妙需要买票。删除旧分支末尾也不改变新分支。编辑第一轮时，合理的前缀就是空列表。

字符串不可变让这个例子容易成立。若消息包含可变附件列表，还要复制内部数据或引用不可变版本。摘要也要回到分叉点，避免旧路线从摘要里绕回来。

## 参考资料

- [用版本号发现两个标签页同时写会话](/zh/blog/java-session-optimistic/)
- [Java 17 · List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html)
- 版本背景 · 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## 读后有感

从第一轮分叉时前缀应为空。若用户希望连正在编辑的消息也带入，则需要清楚区分复制旧内容和保存新内容两个动作。

## 思考

分支中的删除应如何影响原始对话？
