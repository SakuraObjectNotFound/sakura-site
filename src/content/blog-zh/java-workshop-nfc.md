---
title: "搜索词中的组合重音如何对齐"
description: "重音符号有时自己占个座，搜索框能认出老朋友吗？同一个咖啡店名有两种 Unicode 拼法，作为键保存前先比较规范化结果。"
pubDate: 2026-01-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-01-01，本文首次发布于 2026-12-12。

同一个咖啡店名有两种 Unicode 拼法，作为键保存前先比较规范化结果。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
import java.text.Normalizer;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"é","e\u0301","e"}) {
            System.out.println(Normalizer.normalize(s,Normalizer.Form.NFC).equals("é"));
        }
    }
}
```

## 核对输出

```text
true
true
false
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

规范化适合收拢等价拼法，清除重音则是另一个搜索产品决策。

## 思考

带重音的字母和去掉重音的字母是否应命中同一条搜索结果？只做 NFC 能实现这个要求吗？
