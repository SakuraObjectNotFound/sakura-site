---
title: "纽约换钟日到底有多少小时"
description: "纽约的钟一拨，今天的工时表就值得再看一眼。日配额在当地午夜重置，两个相邻午夜之间的实际时长可能改变。"
pubDate: 2026-03-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-03-21，本文首次发布于 2026-12-12。

日配额在当地午夜重置，两个相邻午夜之间的实际时长可能改变。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
import java.time.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"2024-03-10","2024-11-03","2024-11-04"}) {
            System.out.println(Duration.between(LocalDate.parse(s).atStartOfDay(ZoneId.of("America/New_York")),LocalDate.parse(s).plusDays(1).atStartOfDay(ZoneId.of("America/New_York"))).toHours());
        }
    }
}
```

## 核对输出

```text
23
25
24
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [从下载地址保留原始转义](/zh/blog/java-workshop-uri-raw/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

用当地日历描述重置时刻，用 Instant 的差计算实际经过时间。

## 思考

若报表固定按经过的 24 小时分组，纽约的 23 小时那天会混入次日的哪段数据？
