---
title: "计算带填充 Base64 的字段宽度"
description: "末尾那两个等号也要坐车，字段宽度留够了吗？固定宽度导出字段存入 Base64 前要考虑三字节分组和填充。"
pubDate: 2026-07-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-07-14，本文首次发布于 2026-12-12。

固定宽度导出字段存入 Base64 前要考虑三字节分组和填充。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
import java.util.*;
import java.nio.charset.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"A","ABC","ABCD"}) {
            System.out.println(Base64.getEncoder().encodeToString(s.getBytes(StandardCharsets.UTF_8)).length());
        }
    }
}
```

## 核对输出

```text
4
4
8
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [环形缓冲区向后移动一格](/zh/blog/java-workshop-floor-slot/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

如果协议去掉填充或插入换行，长度合同要随之调整。

## 思考

一字节和两字节都能编码成四个字符。只看末尾的等号，怎样推回原来的字节数？
