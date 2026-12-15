---
title: "纽约换钟日到底有多少小时"
description: "纽约的钟一拨，今天的工时表就值得再看一眼。日配额在当地午夜重置，两个相邻午夜之间的实际时长可能改变。"
pubDate: 2026-03-21
firstPublished: 2026-12-12
updatedDate: 2026-12-15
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

## 把两次凌晨一点半放回同一条时间线

我给纽约的值班记录排时间，发现两条记录都写着 2024 年 11 月 3 日 01:30。按文本去重会少一条。这个本地时间有两个合法偏移量，把它们都取出来，才知道两次打卡隔了多久。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
var zone = ZoneId.of("America/New_York");
var wall = LocalDateTime.parse("2024-11-03T01:30");
for (var offset : zone.getRules().getValidOffsets(wall))
    System.out.println(offset + " " + wall.toInstant(offset));
var gap = LocalDateTime.parse("2024-03-10T02:30");
System.out.println(zone.getRules().getValidOffsets(gap).size());
```

**新增输出**

```text
-04:00 2024-11-03T05:30:00Z
-05:00 2024-11-03T06:30:00Z
0
```

秋天的两个 01:30 在 UTC 上相差整整一小时。春天的 02:30 刚好掉进向前拨钟的缺口，一个合法偏移量也没有。单靠日期和钟面时间，有时有两个答案，有时一个也没有。

对已经发生的事件，我会保留时间点以及原始时区。预约表单遇到两个偏移就让人选择，遇到缺口就要求改时间。日报按当地两次午夜划界，边界处的事件只交给后一天。

## 资料与延伸阅读

- [Java SE 17 · ZonedDateTime](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/time/ZonedDateTime.html)
- [同一天数在日历月份里走多远](/zh/blog/java-workshop-period/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [从下载地址保留原始转义](/zh/blog/java-workshop-uri-raw/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

用当地日历描述重置时刻，用 Instant 的差计算实际经过时间。

## 思考

若报表固定按经过的 24 小时分组，纽约的 23 小时那天会混入次日的哪段数据？
