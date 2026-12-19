---
title: "把文档扇出任务控制在剩余配额内"
description: "一次输入五十份文档可能触发五十次模型调用。先按稳定顺序去重并截取本轮名额，把剩余文档留在未处理清单中。"
pubDate: "2026-12-08"
updatedDate: "2026-12-19"
tags: ["Java", "AI", "Agent Workflows"]
firstPublished: 2026-12-12
---

资料清单里重复出现同一份文档，而这一轮只有几个处理名额。先去重，再按原顺序分配额度，才能解释为什么某份文件进了队列、另一份还在等。

## Java 17 · `java WorkflowFanout.java`

```java
import java.util.*;

public class WorkflowFanout {
  static List<String> dispatch(List<String> docs, int slots) {
    return docs.stream().distinct().limit(slots).toList();
  }

  public static void main(String[] args) {
    var actual1 = dispatch(List.of("a", "a", "b", "c"), 2);
    if (!Objects.equals(actual1, List.of("a", "b"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = dispatch(List.of("a"), 0);
    if (!Objects.equals(actual2, List.of())) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

**输出**

```text
[a, b]
[]
```

同一文档 a 只获得一个位置，b 可以填入第二个。零配额不会向工作线程派发任务。

## 参考资料

- [Java 17 · List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html)
- 版本背景 · 2026-12-03 · [Spring AI Agent · Type-safe agentic foundations](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement/)

## 读后有感

留下一个超大文档与许多短文档。按篇计数能限制调用数，但仍需字节或 token 预算来限制单次任务规模。

## 思考

下轮如何保证上轮没有领到名额的文档获得处理？
