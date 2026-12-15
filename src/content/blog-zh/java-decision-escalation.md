---
title: "把需要双人复核的决策分流"
description: "贵重决定配两把椅子，先看看谁得再请一位同事。退款建议的错误成本随金额变化。让策略读取系统中的可信金额，超过业务上限时进入双人复核；缺失金额在进入此步骤之前就要补录。"
pubDate: "2026-11-30"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Decision Models"]
---

> 系列编排日期为 2026-11-30，实际撰写并上线于 2026-12-12。

两笔退款都得到了肯定建议，一笔是零钱，一笔需要两个人签字。先从订单系统取金额，再看模型判断。两项信息来自不同地方，检查的先后会改变工单去向。

## 运行实验

将示例保存为 `DecisionEscalation.java`，用 JDK 17 执行 `java DecisionEscalation.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class DecisionEscalation {
  static String queue(long cents, boolean uncertain) {
    if (cents < 0) throw new IllegalArgumentException();
    if (cents >= 100000) return "two-reviewers";
    return uncertain ? "review" : "standard";
  }

  public static void main(String[] args) {
    var actual1 = queue(100000, false);
    if (!Objects.equals(actual1, "two-reviewers")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = queue(99999, true);
    if (!Objects.equals(actual2, "review")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
two-reviewers
review
```

金额首先决定是否走双审。低于门槛且存在不确定性时，才进入普通人工复核。

## 参考资料

- 2026-11-20 · [Spring AI 2.1.0 · Decision models and sessions](https://spring.io/blog/2026/11/20/spring-ai-2-1-0-GA-available-now/)

## 读后有感

在边界金额两侧分别测试一分钱。阈值与币种必须配套记录，避免跨币种业务直接复用相同整数。

## 思考

哪些因素除了金额还应触发双人审查？
