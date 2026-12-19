---
title: "按错误成本比较两种审批阈值"
description: "错误放行一次昂贵请求可能抵得上五次误拒。在同一标注集上把两种错误分别计数，乘以事先约定的成本，再比较候选阈值。"
pubDate: "2026-11-18"
updatedDate: "2026-12-19"
tags: ["Java", "AI", "Decision Models"]
firstPublished: 2026-12-12
---

审批会上常会听到一句话：第二套规则错得更多。把错放的单和错拒的单分别摊开，如果两种错误的代价不同，这场比较就可能得出另一个结论。

## Java 17 · `java DecisionCost.java`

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

**输出**

```text
7
5
```

一次误放加两次误拒的成本为 7。五次误拒总成本为 5，即使原始错误数量更大。

## 多拦下六个好请求，能换回多少损失

同一份人工标注上，宽松策略错放 3 次、错拒 2 次，严格策略错放 1 次、错拒 8 次。产品同学说严格策略总共错得更多。我们能算出在哪个价位该换策略吗？

[完整代码与输出](/downloads/sakura-java-labs-20261215.zip) · 以下片段放在 `main` 末尾。

```java
System.out.println(cost(3, 2) + " " + cost(1, 8));
for (long price : new long[]{2, 3, 4}) {
    long loose = 3 * price + 2;
    long strict = price + 8;
    System.out.println(price + " " + (loose - strict));
}
```

**新增输出**

```text
17 13
2 -2
3 0
4 2
```

把错拒一次的代价定为一个单位。变严格能省两次错放，却多付六次错拒。差额等于两倍错放单价减六，单价为三时正好抵消。原函数采用五倍，严格策略因此省四个单位。

先让各业务组分别填出能接受的成本区间，再在同一批样本上重放。区间跨过三时，把两边的错误单列给决策人看，一张总分表会遮住这次翻转。

## 参考资料

- [衡量自动放行结果的精确率](/zh/blog/java-decision-precision/)
- [Google · Precision & recall](https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall)
- 版本背景 · 2026-11-09 · [Spring AI 2.1.0-RC2](https://spring.io/blog/2026/11/09/spring-ai-2-1-0-RC2-available-now/)

## 读后有感

将误放成本翻倍后重新选阈值。最优选择随业务损失变化，适合同时报告错误计数和加权总额。

## 思考

错误成本随客户类型变化时，应怎样制作评测表？
