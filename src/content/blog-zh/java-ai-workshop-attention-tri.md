---
title: "因果注意力实际允许多少位置对"
description: "坐在第一排的词元只能看自己，最后一排倒是全看见了。长度为 n 的因果序列，每个位置能看见自己和前面的词元。这里计算可见位置对数，用来核对小型掩码。"
pubDate: 2026-11-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI Engineering"]
featured: false
draft: false
---

资料归档日为 2026-11-11，本文首次发布于 2026-12-12。

长度为 n 的因果序列，每个位置能看见自己和前面的词元。这里计算可见位置对数，用来核对小型掩码。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1","3","8"}) {
            System.out.println((long)Integer.parseInt(s)*(Integer.parseInt(s)+1L)/2);
        }
    }
}
```

## 核对输出

```text
1
6
36
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [为单层注意力缓存估算字节数](/zh/blog/java-ai-workshop-kv-size/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

掩码里允许的格子数与执行器实际分配的显存是两种量。

## 思考

第九个词元加入后，多出来的可见位置对有哪些？把它们在九行九列的图上圈出来。
