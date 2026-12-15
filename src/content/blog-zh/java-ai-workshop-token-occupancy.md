---
title: "把提示词占用换算成上下文百分比"
description: "提示词先把座位占了，留给回答的还有多少？同一个 4096 词元窗口，界面需要在用户发送前展示已用百分比。例子只接收分词器给出的实际计数。"
pubDate: 2026-09-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI Engineering"]
featured: false
draft: false
---

资料归档日为 2026-09-11，本文首次发布于 2026-12-12。

同一个 4096 词元窗口，界面需要在用户发送前展示已用百分比。例子只接收分词器给出的实际计数。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1024","2048","4096"}) {
            System.out.println(100L * Integer.parseInt(s) / 4096);
        }
    }
}
```

## 核对输出

```text
25
50
100
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [计算无补零音频窗口的帧数](/zh/blog/java-ai-workshop-audio-frames/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

这是整数百分比，阈值判断应该使用原始计数，舍入后的数字只用于显示。

## 思考

提示词已经占满上下文，还要为回答留出 512 个词元。哪部分输入可以先缩短，又能保留原问题？
