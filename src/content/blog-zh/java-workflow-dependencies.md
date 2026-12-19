---
title: "找出助手工作流中可以开始的步骤"
description: "给助手排个早班。生成简报要等检索和去重完成。用依赖集合判断就绪，并把已完成节点排除；生产调度还要用原子认领取代单纯查询。"
pubDate: "2026-12-05"
updatedDate: "2026-12-19"
tags: ["Java", "AI", "Agent Workflows"]
firstPublished: 2026-12-12
---

撰稿步骤等检索，也可能等去重。只盯着刚刚完成的一项，容易把草稿过早放进队列。把所有前置任务列出来，逐项同完成集合核对。

## Java 17 · `java WorkflowDependencies.java`

```java
import java.util.*;

public class WorkflowDependencies {
  static boolean ready(String node, Set<String> needs, Set<String> done) {
    return !done.contains(node) && done.containsAll(needs);
  }

  public static void main(String[] args) {
    var actual1 = ready("draft", Set.of("find"), Set.of("find"));
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = ready("draft", Set.of("find", "clean"), Set.of("find"));
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

**输出**

```text
true
false
```

find 已完成时可以释放只依赖它的 draft。增加尚未完成的 clean 依赖后，就绪条件随之失败。

## 参考资料

- [Java 17 · Set](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Set.html)
- 版本背景 · 2026-12-03 · [Spring AI Agent · Type-safe agentic foundations](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement/)

## 读后有感

故意造一个循环依赖。所有节点都可能长期不就绪；提交工作流时的环检测与执行时的就绪判断应分别测试。

## 思考

依赖节点失败后，哪些下游步骤仍可执行？
