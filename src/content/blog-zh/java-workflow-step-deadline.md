---
title: "给子步骤传递剩余时间预算"
description: "总共只剩两秒，每个子任务都想再要两秒。父请求只剩两秒时，给检索步骤配置十秒超时会拖住整条链。用同一单调时钟的毫秒值比较局部上限和剩余时间，零表示跳过。"
pubDate: "2026-12-08"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Agent Workflows"]
---

> 系列编排日期为 2026-12-08，实际撰写并上线于 2026-12-12。

用户请求只剩两秒，下一个检索步骤却默认能等十秒。开工前重新算一次剩余额度，把较短的时限传下去，子任务才会和调用它的人在同一刻收手。

## 运行实验

将示例保存为 `WorkflowStepDeadline.java`，用 JDK 17 执行 `java WorkflowStepDeadline.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class WorkflowStepDeadline {
  static long allowance(long deadline, long now, long stepCap) {
    if (stepCap < 0) throw new IllegalArgumentException();
    return now >= deadline ? 0 : Math.min(stepCap, deadline - now);
  }

  public static void main(String[] args) {
    var actual1 = allowance(100, 80, 50);
    if (!Objects.equals(actual1, 20L)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = allowance(100, 100, 50);
    if (!Objects.equals(actual2, 0L)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
20
0
```

父期限还剩 20 时，即使步骤上限为 50，也只能得到 20。恰好到期时返回零。

## 参考资料

- 2026-12-03 · [Spring AI Agent · Type-safe agentic foundations](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement/)

## 读后有感

让排队耗时占掉绝大部分父请求期限。剩余时间要在真正发出调用前重算，否则入队时的数值会误导客户端。

## 思考

流式回答已经输出一半时，阶段截止应如何表现？
