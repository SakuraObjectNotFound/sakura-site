---
title: "从首末词元时间计算解码速度"
description: "21 个词元只隔了 20 段时间，数栅栏时那道老题又回来了。一次流式输出有 21 个词元，从首个到末个之间只有 20 个间隔，计时窗口要与分子对应。"
pubDate: 2026-07-29
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "AI Engineering"]
featured: false
draft: false
---

资料归档日为 2026-07-29，本文首次发布于 2026-12-12。

一次流式输出有 21 个词元，从首个到末个之间只有 20 个间隔，计时窗口要与分子对应。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1000","2000","500"}) {
            System.out.println(20000 / Integer.parseInt(s));
        }
    }
}
```

## 核对输出

```text
20
10
40
```

## 同样每秒二十个词元，谁让人多等了五秒

我从发送时刻开始记毫秒。两次请求都返回 21 个词元，首尾相隔一秒。第三次只回了一个。报表如果只留一个速度数字，会把哪段体验藏起来？

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
for (int[] r : new int[][]{{100,1100,21},{5100,6100,21},{300,300,1}}) {
    int gaps = r[2] - 1;
    String rate = r[1] > r[0] && gaps > 0
        ? Double.toString(1000.0 * gaps / (r[1] - r[0])) : "n/a";
    System.out.println(r[0] + " " + rate + " " + r[1]);
}
```

**新增输出**

```text
100 20.0 1100
5100 20.0 6100
300 n/a 300
```

首词元已经出现，后面只剩 20 个到达间隔。用 21 做分子会把速度抬高 5%。第二行的额外五秒全部发生在开头。第三行没有任何可观测间隔，填零还会拖低整组均值。

我会另记首屏时间、末尾时间和有效速度样本数。若客户端一次收到多个词元，还要先说明时间戳对应网络分块还是模型输出，否则连间隔数都没法对齐。

## 资料与延伸阅读

- [p95 快了九倍，怎么反而少了两份回答？](/zh/blog/java-rag-tail-latency/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [切块重叠时算清下一块起点](/zh/blog/java-ai-workshop-overlap-stride/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

这里的输入是毫秒。首词元之前的排队时间应该单独进入用户等待指标。

## 思考

两次请求都在一秒内从首词元走到末词元，其中一次等了五秒才看到开头。该把这五秒记在哪一项？
