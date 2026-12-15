---
title: "统计功能开关位图中的启用项"
description: "一排开关挤进一个数，数数今天谁亮着。兼容性报表只要开启项数量，一个整数位图可以在解码边界完成统计。"
pubDate: 2026-06-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-06-10，本文首次发布于 2026-12-12。

兼容性报表只要开启项数量，一个整数位图可以在解码边界完成统计。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"0","5","15"}) {
            System.out.println(Integer.bitCount(Integer.parseInt(s)));
        }
    }
}
```

## 核对输出

```text
0
2
4
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [归并资源路径中的点段](/zh/blog/java-workshop-path-normal/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

保留位也会被计数；协议包含保留位时先和可用位掩码相与。

## 思考

把 32 位整数的最高位单独置为 1，结果会是负数。此时有几个开关打开？
