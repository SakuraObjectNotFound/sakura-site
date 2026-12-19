---
title: "衡量自动放行结果的精确率"
description: "运营人员最先看到自动放行的工单。用已核对正确的放行数除以所有已审计的放行数；无人被放行时保留未定义状态。"
pubDate: "2026-11-21"
updatedDate: "2026-12-19"
tags: ["Java", "AI", "Decision Models"]
firstPublished: 2026-12-12
---

翻开四张已经自动放行的工单，其中三张经核对确实该放行。这次审计能回答一个很具体的问题：交给系统放行的单里，有多少张判对了？先把分母圈出来。

## Java 17 · `java DecisionPrecision.java`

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

**输出**

```text
OptionalDouble[0.75]
OptionalDouble.empty
```

三次正确放行、一次错误放行得到 0.75。没有任何放行时返回空值，防止报表误算为百分之零。

## 各抽十单，为什么九成准确还会低估

自动放行的一千单里，九百单来自常规队列，一百单来自特殊队列。每组随机抽十单，分别发现零次和两次错放。把两组直接相加得到九成，这个数适合写进全站报告吗？

[完整代码与输出](/downloads/sakura-java-labs-20261215.zip) · 以下片段放在 `main` 末尾。

```java
double routine = precision(10, 0).orElseThrow();
double special = precision(8, 2).orElseThrow();
double estimate = (900 * routine + 100 * special) / 1000;
System.out.println(precision(18, 2).orElseThrow());
System.out.println(estimate);
System.out.println(precision(0, 0).isPresent());
```

**新增输出**

```text
0.9
0.98
false
```

抽样表里特殊单占一半，实际放行中只占一成。按队列规模还原，预计常规单有 900 单正确，特殊单有 80 单正确。98% 是按样本推算的点估计，十单全对仍可能来自有错误的队列。

同时报告每层的放行量、抽样量和错放数。某层一单没审时，保留缺失状态并追加样本，别把它填成满分。被拒绝的单子要另抽，才能研究漏放。

## 参考资料

- [按模型结论分层抽取审查样本](/zh/blog/java-decision-stratify/)
- [Google · Precision & recall](https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall)
- 版本背景 · 2026-11-20 · [Spring AI 2.1.0 · Decision models and sessions](https://spring.io/blog/2026/11/20/spring-ai-2-1-0-GA-available-now/)

## 读后有感

仅审查被投诉的放行记录会产生抽样偏差。精确率如何估计还取决于哪些记录进入过人工审计。

## 思考

人工只审了一部分放行工单，如何估计总体精确率？
