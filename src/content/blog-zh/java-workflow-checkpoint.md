---
title: "从已提交的检查点恢复草稿生成"
description: "问最后一个存盘成功的检查点。每步产物写入成功后再记录完成标记。恢复时沿固定流程寻找第一个未完成阶段；中途写坏的产物应在记录标记前被检测出来。"
pubDate: "2026-12-07"
updatedDate: "2026-12-19"
tags: ["Java", "AI", "Agent Workflows"]
firstPublished: 2026-12-12
---

资料抓取已经提交，草稿还没写完，服务便重启了。恢复器要找的是第一项没有可靠产物的工作。把“已开始”和“已提交”在记录里分清，就能少做一次重复调用。

## Java 17 · `java WorkflowCheckpoint.java`

```java
import java.util.*;

public class WorkflowCheckpoint {
  static String restart(Set<String> committed) {
    return List.of("fetch", "draft", "review").stream()
        .filter(n -> !committed.contains(n))
        .findFirst()
        .orElse("done");
  }

  public static void main(String[] args) {
    var actual1 = restart(Set.of("fetch"));
    if (!Objects.equals(actual1, "draft")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = restart(Set.of("fetch", "draft", "review"));
    if (!Objects.equals(actual2, "done")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

**输出**

```text
draft
done
```

只记录 fetch 时，恢复位置是 draft。所有阶段都有完成记录时返回 done，无需重新调用模型。

## 参考资料

- [Java 17 · Set](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Set.html)
- 版本背景 · 2026-12-03 · [Spring AI Agent · Type-safe agentic foundations](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement/)

## 读后有感

在写出产物与记录标记之间模拟故障。恢复后可能重跑该步，产物写入操作需要能够安全覆盖或按版本去重。

## 思考

证据版本变了，哪些已完成节点需要失效？
