---
title: "给概率预测打 Brier 分数"
description: "每次都说「九成把握」，月底可以算总账了。概率预测要同时看方向和信心。对单个二分类样本计算预测概率与 0 或 1 的平方差，在固定样本集上取均值，越低越好。"
pubDate: "2026-11-24"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Decision Models"]
---

> 系列编排日期为 2026-11-24，实际撰写并上线于 2026-12-12。

模型给了 0.75 的概率。这行数字记进日志时还不能打分，得等真实结果回来。把同一个预测分别配上一次成功、一次失败，就能看出信心会怎样影响误差。

## 运行实验

将示例保存为 `DecisionBrier.java`，用 JDK 17 执行 `java DecisionBrier.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class DecisionBrier {
  static double brier(double p, boolean yes) {
    if (!(p >= 0 && p <= 1)) throw new IllegalArgumentException();
    double d = p - (yes ? 1 : 0);
    return d * d;
  }

  public static void main(String[] args) {
    var actual1 = brier(0.75, true);
    if (!Objects.equals(actual1, 0.0625)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = brier(0.75, false);
    if (!Objects.equals(actual2, 0.5625)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
0.0625
0.5625
```

同样预测 0.75，如果实际为真，误差平方是 0.0625；若实际为假则为 0.5625。

## 参考资料

- 2026-11-20 · [Spring AI 2.1.0 · Decision models and sessions](https://spring.io/blog/2026/11/20/spring-ai-2-1-0-GA-available-now/)

## 读后有感

对同一个错误分别给 0.6 与 0.99 的信心。平方误差会让盲目的高信心付出更高代价。

## 思考

为什么良好的平均分仍可能掩盖某个概率区间的偏差？
