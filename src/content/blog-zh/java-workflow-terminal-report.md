---
title: "把部分完成的工作流汇总给用户"
description: "做完七成，怎样写一封不让人误会的回执？研究助手可能写完两节却漏了一节的资料。将预期章节与实际产物相减，给用户显示缺失清单；列表为空时仍需另做内容验收。"
pubDate: "2026-12-12"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Agent Workflows"]
---

> 系列编排日期为 2026-12-12，实际撰写并上线于 2026-12-12。

风险一节还空着，成本一节已经写完。如果页面只报“任务结束”，读者就不知道哪些内容可以拿走。逐项比对承诺的章节与现有正文，把空缺直接列给读者。

## 运行实验

将示例保存为 `WorkflowTerminalReport.java`，用 JDK 17 执行 `java WorkflowTerminalReport.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class WorkflowTerminalReport {
  static List<String> outstanding(List<String> planned, Map<String, String> outputs) {
    return planned.stream().filter(k -> outputs.getOrDefault(k, "").isBlank()).toList();
  }

  public static void main(String[] args) {
    var actual1 = outstanding(List.of("cost", "risk"), Map.of("cost", "ok"));
    if (!Objects.equals(actual1, List.of("risk"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = outstanding(List.of("risk"), Map.of("risk", " "));
    if (!Objects.equals(actual2, List.of("risk"))) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
[risk]
[risk]
```

只有 cost 有正文时，risk 进入未完成列表。单有一个值为空白的键也不能算交付。

## 参考资料

- 2026-12-03 · [Spring AI Agent · Type-safe agentic foundations](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement/)

## 读后有感

把只有空白的章节标记为已保存。存在键并不代表产物可用，发布前还应核对证据和审阅状态。

## 思考

部分交付后补发缺失章节，如何让读者识别最终版本？
