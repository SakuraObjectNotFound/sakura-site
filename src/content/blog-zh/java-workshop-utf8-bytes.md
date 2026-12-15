---
title: "UTF-8 消息按字节限长"
description: "字符数刚刚好，UTF-8 称重时却超标了。消息队列按字节限长，界面的字符计数却把汉字记作一个单位。"
pubDate: 2026-10-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-10-11，本文首次发布于 2026-12-12。

消息队列按字节限长，界面的字符计数却把汉字记作一个单位。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
import java.nio.charset.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"ab","中","🍵"}) {
            System.out.println(s.getBytes(StandardCharsets.UTF_8).length);
        }
    }
}
```

## 核对输出

```text
2
3
4
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [从二分查找的负值还原插入点](/zh/blog/java-workshop-binary-search/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

这些长度适合算传输预算；截断时还要保留完整码点。

## 思考

一个字段最多容纳 6 个 UTF-8 字节，能否同时放下一个汉字和样例中的茶杯表情？
