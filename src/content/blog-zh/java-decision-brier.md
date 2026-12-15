---
title: "给概率预测打 Brier 分数"
description: "每次都说「九成把握」，月底可以算总账了。概率预测要同时看方向和信心。对单个二分类样本计算预测概率与 0 或 1 的平方差，在固定样本集上取均值，越低越好。"
pubDate: "2026-11-24"
updatedDate: 2026-12-15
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

## 平均都报五成，哪一个更值得信任？

十张工单分成两组，五张来自新入口，五张来自旧入口。前一组只有一张确实要升级处理，后一组有四张。模型 A 统一报 0.5，模型 B 在两组分别报 0.8 和 0.2。两者平均都报五成，能拿这件事说明预测一样好吗？

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
for (double p : new double[]{0.5, 0.8, 0.2}) {
    double loss = 0;
    for (int i = 0; i < 5; i++) {
        loss += brier(p, i == 0);
        loss += brier(1 - p, i < 4);
    }
    System.out.printf(Locale.ROOT, "%.1f %.2f%n", p, loss / 10);
}
```

**新增输出**

```text
0.5 0.25
0.8 0.52
0.2 0.16
```

第一列只列新入口的概率。第二行把高信心给错了组，十张中有八张各罚 0.64，两张各罚 0.04，合计 5.2。把两组的概率交换，损失立刻降到 1.6。三行的总体预测均值完全相同，差别全在概率跟谁配对。

这里故意借用了本批的真实比例构造第三行。上线前我会先冻结概率，再用下周工单重算，并把没有回传结果的数量单列。拿答案调好概率再用同十张单宣布胜利，未免太照顾选手了。

## 参考资料

- [scikit-learn · Brier score loss](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.brier_score_loss.html)
- [衡量自动放行结果的精确率](/zh/blog/java-decision-precision/)
- 2026-11-20 · [Spring AI 2.1.0 · Decision models and sessions](https://spring.io/blog/2026/11/20/spring-ai-2-1-0-GA-available-now/)

## 读后有感

对同一个错误分别给 0.6 与 0.99 的信心。平方误差会让盲目的高信心付出更高代价。

## 思考

为什么良好的平均分仍可能掩盖某个概率区间的偏差？
