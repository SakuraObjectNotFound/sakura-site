---
title: "温度如何改变两个候选的赔率"
description: "固定两个词元的 logit 差值为 2。温度改变差值进入指数前的缩放，从而改变两者的赔率。"
pubDate: 2026-01-16
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "AI Engineering"]
featured: false
draft: false
---

两个分数相差 ln 4，温度为 1 时赔率为四比一。把温度调到 2，相同的差距只给出二比一。

## Java 17 · `java Demo.java`

```java
import java.util.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"0.5","1","2"}) {
            System.out.println(String.format(Locale.ROOT,"%.3f",Math.exp(2/Double.parseDouble(s))));
        }
    }
}
```

**输出**

```text
54.598
7.389
2.718
```

## 赔率相同，第一名的概率也相同吗

候选词 A 和 B 的分数分别为 3 和 1，温度固定为 1。先把分数同时加 10，再请来一位与 A 同分的 C。如果界面只展示 A 和 B 的赔率，用户会错过什么变化？

[完整代码与输出](/downloads/sakura-java-labs-20261215.zip) · 以下片段放在 `main` 末尾。

```java
for (double[] scores : new double[][]{{3,1}, {13,11}, {13,11,13}}) {
    double sum = 0;
    for (double x : scores) sum += Math.exp(x - scores[0]);
    double odds = Math.exp(scores[0] - scores[1]);
    System.out.printf(Locale.ROOT, "%.3f %.3f%n", odds, 1 / sum);
}
```

**新增输出**

```text
7.389 0.881
7.389 0.881
7.389 0.468
```

所有行中 A 都比 B 多两分，所以赔率毫无变化。第三行的分母却多了一个与 A 等重的候选，A 的概率从约 88% 降到不足一半。减去同一个最大值还让指数的参数都落在零或负数一侧。

这里特意把最大项放在第一位。实际数据先遍历求最大值。比较两次生成的概率时，一并记录温度和过滤后还在场的候选集合，才能复现分母。

## 资料与延伸阅读

- [束搜索扩展一步会产生多少候选](/zh/blog/java-ai-workshop-beam-size/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

这里算的是两项概率之比；给出整个词表上的单项概率还需要归一化分母。

## 思考

把两项的分数同时加 10，哪一组赔率会改变？用分数差解释一次。
