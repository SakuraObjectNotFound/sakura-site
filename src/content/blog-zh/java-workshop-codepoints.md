---
title: "Java 怎样统计补充平面字符"
description: "一个表情算几个字符？先问问 Java 拿的哪把尺。昵称里的茶杯会占用两个 UTF-16 单元，校验时需要先选定长度单位。"
pubDate: 2026-12-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-12-08，本文首次发布于 2026-12-12。

昵称里的茶杯会占用两个 UTF-16 单元，校验时需要先选定长度单位。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"茶","🍵","A🍵"}) {
            System.out.println(s.codePointCount(0,s.length()));
        }
    }
}
```

## 核对输出

```text
1
1
2
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [金额作为 Map 键时的尾零](/zh/blog/java-workshop-money-key/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

一个码点仍可能只是组合字形的一部分；界面的视觉长度要单独处理。

## 思考

把字母 e 和组合重音拼起来，人眼看见几个字符，程序又数到几个码点？
