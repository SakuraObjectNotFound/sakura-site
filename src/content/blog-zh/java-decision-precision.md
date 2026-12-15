---
title: "衡量自动放行结果的精确率"
description: "今天一单都没放行，精确率该给自己打几分？运营人员最先看到自动放行的工单。用已核对正确的放行数除以所有已审计的放行数；无人被放行时保留未定义状态。"
pubDate: "2026-11-21"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Decision Models"]
---

> 系列编排日期为 2026-11-21，实际撰写并上线于 2026-12-12。

翻开四张已经自动放行的工单，其中三张经核对确实该放行。这次审计能回答一个很具体的问题：交给系统放行的单里，有多少张判对了？先把分母圈出来。

## 运行实验

将示例保存为 `DecisionPrecision.java`，用 JDK 17 执行 `java DecisionPrecision.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class DecisionPrecision {
  static OptionalDouble precision(int tp, int fp) {
    long n = (long) tp + fp;
    return n == 0 ? OptionalDouble.empty() : OptionalDouble.of((double) tp / n);
  }

  public static void main(String[] args) {
    var actual1 = precision(3, 1);
    if (!Objects.equals(actual1, OptionalDouble.of(0.75)))
      throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = precision(0, 0);
    if (!Objects.equals(actual2, OptionalDouble.empty()))
      throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
OptionalDouble[0.75]
OptionalDouble.empty
```

三次正确放行、一次错误放行得到 0.75。没有任何放行时返回空值，防止报表误算为百分之零。

## 参考资料

- 2026-11-20 · [Spring AI 2.1.0 · Decision models and sessions](https://spring.io/blog/2026/11/20/spring-ai-2-1-0-GA-available-now/)

## 读后有感

仅审查被投诉的放行记录会产生抽样偏差。精确率如何估计还取决于哪些记录进入过人工审计。

## 思考

人工只审了一部分放行工单，如何估计总体精确率？
