---
title: "计算人工复核队列的实际负担"
description: "模型说交给人工，人工想知道今天几点能下班。模型可以通过把所有难题送审来提高通过部分的准确率。把送审数和自动处理数一起报告，并换算成当班人员要接的工单。"
pubDate: "2026-11-22"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Decision Models"]
---

> 系列编排日期为 2026-11-22，实际撰写并上线于 2026-12-12。

把最难的工单全送人工，自动审批的数字会很好看。轮到排班的人，还得知道明天早上有多少单等着开。把同一批结果再按去向数一遍。

## 运行实验

将示例保存为 `DecisionCoverage.java`，用 JDK 17 执行 `java DecisionCoverage.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class DecisionCoverage {
  static long workload(List<String> decisions) {
    return decisions.stream().filter("review"::equals).count();
  }

  public static void main(String[] args) {
    var actual1 = workload(List.of("review", "accept", "review"));
    if (!Objects.equals(actual1, 2L)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = workload(List.of("accept"));
    if (!Objects.equals(actual2, 0L)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
2
0
```

每出现一个 review 就增加人工计数。这个数字衡量来件量，不能直接代表耗费的审查分钟数。

## 参考资料

- 2026-11-20 · [Spring AI 2.1.0 · Decision models and sessions](https://spring.io/blog/2026/11/20/spring-ai-2-1-0-GA-available-now/)

## 读后有感

把每日工单量翻倍，即使送审率相同，人工工作量也会翻倍。把数量与比例放在一起有助于排班。

## 思考

如何从审查工单数估算人时？
