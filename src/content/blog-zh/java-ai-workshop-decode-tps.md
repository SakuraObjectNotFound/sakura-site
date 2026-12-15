---
title: "从首末词元时间计算解码速度"
description: "21 个词元只隔了 20 段时间，数栅栏时那道老题又回来了。一次流式输出有 21 个词元，从首个到末个之间只有 20 个间隔，计时窗口要与分子对应。"
pubDate: 2026-07-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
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

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [切块重叠时算清下一块起点](/zh/blog/java-ai-workshop-overlap-stride/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

这里的输入是毫秒。首词元之前的排队时间应该单独进入用户等待指标。

## 思考

两次请求都在一秒内从首词元走到末词元，其中一次等了五秒才看到开头。该把这五秒记在哪一项？
