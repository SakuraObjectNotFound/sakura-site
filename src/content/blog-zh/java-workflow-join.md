---
title: "为并行子任务设置汇合条件"
description: "两个检索器各负责一个资料库。重复完成通知不应代替另一侧的完成事件，使用任务标识集合判断是否可以开始合稿。"
pubDate: "2026-12-06"
updatedDate: "2026-12-19"
tags: ["Java", "AI", "Agent Workflows"]
firstPublished: 2026-12-12
---

并行检索需要两份材料。收件箱里有两封完成通知，却可能都是同一个检索器发来的。汇合条件应该说清等的是哪两个任务，而不单是还差几封通知。

## Java 17 · `java WorkflowJoin.java`

```java
import java.util.*;

public class WorkflowJoin {
  static boolean joined(Set<String> expected, List<String> signals) {
    return !expected.isEmpty() && new HashSet<>(signals).containsAll(expected);
  }

  public static void main(String[] args) {
    var actual1 = joined(Set.of("a", "b"), List.of("a", "a"));
    if (!Objects.equals(actual1, false)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = joined(Set.of("a", "b"), List.of("b", "a"));
    if (!Objects.equals(actual2, true)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

**输出**

```text
false
true
```

两条 a 通知只代表一个完成任务。通知顺序为 b、a 时两者都已完成，可以汇合。

## 参考资料

- [Java 17 · HashSet](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/HashSet.html)
- 版本背景 · 2026-12-03 · [Spring AI Agent · Type-safe agentic foundations](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement/)

## 读后有感

把来自另一轮研究的完成消息送进来。真实系统应使用运行 ID 与节点 ID 的组合，避免一条旧通知过早触发合稿。

## 思考

一个子任务永久失败时，是否允许生成带缺项的报告？
