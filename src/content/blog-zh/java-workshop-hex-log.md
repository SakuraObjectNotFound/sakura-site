---
title: "用定宽十六进制记录单字节状态"
description: "一个字节换成十六进制，前导零也要穿戴整齐。状态码低于 16 时也要写两位，日志比较器才能按字节对齐。"
pubDate: 2026-12-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-12-08，本文首次发布于 2026-12-12。

状态码低于 16 时也要写两位，日志比较器才能按字节对齐。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
import java.util.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"0","15","255"}) {
            System.out.println(HexFormat.of().toHexDigits((byte)Integer.parseInt(s)));
        }
    }
}
```

## 核对输出

```text
00
0f
ff
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [金额作为 Map 键时的尾零](/zh/blog/java-workshop-money-key/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

转换为 byte 只保留低八位，协议输入超界时应先校验。

## 思考

一条日志只写了 f，另一条写 0f。拼接多个字节时，少写的那个零会让哪一步变得含糊？
