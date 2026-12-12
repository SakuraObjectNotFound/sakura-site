---
title: "按错误成本比较两种审批阈值"
description: "错误放行一次昂贵请求可能抵得上五次误拒。在同一标注集上把两种错误分别计数，乘以事先约定的成本，再比较候选阈值。"
pubDate: "2026-11-18"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Decision Models"]
---

> 系列编排日期为 2026-11-18，实际撰写并上线于 2026-12-12。

## 背景与做法

Spring AI 的 DecisionModel 把有限选项的模型决策带进类型化接口。取得模型结论之后，阈值、人工复核和质量统计仍由业务方定义。

## 运行实验

将示例保存为 `DecisionCost.java`，用 JDK 17 执行 `java DecisionCost.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class DecisionCost {
  static long cost(int falseAccept, int falseReject) {
    if (falseAccept < 0 || falseReject < 0) throw new IllegalArgumentException();
    return 5L * falseAccept + falseReject;
  }

  public static void main(String[] args) {
    var actual1 = cost(1, 2);
    if (!Objects.equals(actual1, 7L)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = cost(0, 5);
    if (!Objects.equals(actual2, 5L)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
7
5
```

一次误放加两次误拒的成本为 7。五次误拒总成本为 5，即使原始错误数量更大。

## 参考资料

- 2026-11-09 · [Spring AI 2.1.0-RC2](https://spring.io/blog/2026/11/09/spring-ai-2-1-0-RC2-available-now/)

## 读后有感

将误放成本翻倍后重新选阈值。最优选择随业务损失变化，适合同时报告错误计数和加权总额。

## 思考

错误成本随客户类型变化时，应怎样制作评测表？
