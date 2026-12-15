---
title: "把负时间戳拆成秒与毫秒"
description: "把时针拨到纪元前一毫秒，秒数和余数怎么分？历史索引按秒分区，毫秒为负时仍需保留正确的 Unix 秒。"
pubDate: 2026-03-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-03-22，本文首次发布于 2026-12-12。

历史索引按秒分区，毫秒为负时仍需保留正确的 Unix 秒。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
import java.time.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"-1","0","1001"}) {
            System.out.println(Instant.ofEpochMilli(Long.parseLong(s)).getEpochSecond());
        }
    }
}
```

## 核对输出

```text
-1
0
1
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [纽约换钟日到底有多少小时](/zh/blog/java-workshop-dst-hours/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

负一毫秒属于此前一秒的最后位置；简单向零截断会改变分区。

## 思考

把纪元前一毫秒拆成整秒和非负毫秒余数，再合回去，能否精确还原为 −1？
