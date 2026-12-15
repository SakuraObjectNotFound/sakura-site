---
title: "按步骤副作用决定是否重试"
description: "再查一次通常没事，再提交一次可就热闹了。草稿评分超时通常可以重新计算，已提交付款但回执丢失则要先查账。把步骤性质和失败原因一起纳入策略，重试次数由外层预算限制。"
pubDate: "2026-12-09"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Agent Workflows"]
---

> 系列编排日期为 2026-12-09，实际撰写并上线于 2026-12-12。

评分请求超时和支付请求超时，在日志里都只有“超时”两个字。前者可以重新算一次，后者得先核对交易是否落账。把步骤的副作用随错误一起交给重试策略。

## 运行实验

将示例保存为 `WorkflowRetryClass.java`，用 JDK 17 执行 `java WorkflowRetryClass.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class WorkflowRetryClass {
  static String recover(boolean readOnly, boolean transientFailure) {
    if (!transientFailure) return "inspect";
    return readOnly ? "retry" : "reconcile";
  }

  public static void main(String[] args) {
    var actual1 = recover(true, true);
    if (!Objects.equals(actual1, "retry")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = recover(false, true);
    if (!Objects.equals(actual2, "reconcile")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
retry
reconcile
```

两次都属于暂时故障，但只读操作可以重试，带写入的操作先进入核对状态。

## 参考资料

- 2026-12-03 · [Spring AI Agent · Type-safe agentic foundations](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement/)

## 读后有感

在付款成功后丢弃回执。即便网络错误是暂时的，业务结果也不确定，应使用交易标识先核账。

## 思考

哪些操作可以借助幂等键改变重试策略？
