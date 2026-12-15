---
title: "恢复人工确认中的工作流"
description: "等审批等到服务重启，签过的字还算数吗？只有等待人工的实例才应消费审阅结果。把拒绝送回编辑、通过送到交付，状态已结束时忽略重复通知并保留审计记录。"
pubDate: "2026-12-10"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Agent Workflows"]
---

> 系列编排日期为 2026-12-10，实际撰写并上线于 2026-12-12。

审核员打开旧通知点了通过，但这份草稿昨天就已经交付。先看实例是否仍在等人工决定，再接受审核结果，迟来的点击就能有一个确定的处理方式。

## 运行实验

将示例保存为 `WorkflowHumanResume.java`，用 JDK 17 执行 `java WorkflowHumanResume.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class WorkflowHumanResume {
  static String reviewed(String state, boolean approved) {
    if (!state.equals("waiting")) return state;
    return approved ? "deliver" : "edit";
  }

  public static void main(String[] args) {
    var actual1 = reviewed("waiting", false);
    if (!Objects.equals(actual1, "edit")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = reviewed("done", true);
    if (!Objects.equals(actual2, "done")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
edit
done
```

等待状态收到拒绝时回到编辑。已经完成的实例再收到同意时保留终态。

## 参考资料

- 2026-12-03 · [Spring AI Agent · Type-safe agentic foundations](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement/)

## 读后有感

让批准和撤回同时到达。同一等待状态的更新需要有条件地写入，避免重复交付。

## 思考

审核通过后又收到拒绝通知，该以什么决定先后？
