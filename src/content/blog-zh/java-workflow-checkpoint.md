---
title: "从已提交的检查点恢复草稿生成"
description: "每步产物写入成功后再记录完成标记。恢复时沿固定流程寻找第一个未完成阶段；中途写坏的产物应在记录标记前被检测出来。"
pubDate: "2026-12-07"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Agent Workflows"]
---

> 系列编排日期为 2026-12-07，实际撰写并上线于 2026-12-12。

## 背景与做法

Spring AI Agent 将子代理和工作流组织为显式步骤。这个练习只用 JDK 演示其中一个执行语义，可以直接拿已知输入做回归。

## 运行实验

将示例保存为 `WorkflowCheckpoint.java`，用 JDK 17 执行 `java WorkflowCheckpoint.java`。两个样例在本地运行，断言失败时程序会报出实际值。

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

## 检查结果

```text
draft
done
```

只记录 fetch 时，恢复位置是 draft。所有阶段都有完成记录时返回 done，无需重新调用模型。

## 参考资料

- 2026-12-03 · [Spring AI Agent · Type-safe agentic foundations](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement/)

## 读后有感

在写出产物与记录标记之间模拟故障。恢复后可能重跑该步，产物写入操作需要能够安全覆盖或按版本去重。

## 思考

证据版本变了，哪些已完成节点需要失效？
