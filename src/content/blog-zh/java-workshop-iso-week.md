---
title: "年末订单怎样落到 ISO 周年"
description: "十二月底的订单怎么跑进了下一年？翻翻 ISO 周历。周报在跨年时可能把十二月底的订单放进下一周年，分组键要从同一套周规则取年份。"
pubDate: 2026-04-07
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-04-07，本文首次发布于 2026-12-12。

周报在跨年时可能把十二月底的订单放进下一周年，分组键要从同一套周规则取年份。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
import java.time.*;
import java.time.temporal.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"2019-12-30","2021-01-01","2021-01-04"}) {
            System.out.println(LocalDate.parse(s).get(IsoFields.WEEK_BASED_YEAR));
        }
    }
}
```

## 核对输出

```text
2020
2020
2021
```

## 十二月最后一张单，跑进了一月第一周

我把年末的三张单按周装订。财务给我的要求很朴素，周一到周日只能装成一册。先打印错配的键，再把年和周号都交给 ISO 规则。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
for (String s : new String[]{"2018-12-31","2019-01-01","2019-12-30"}) {
    var date = LocalDate.parse(s);
    int week = date.get(IsoFields.WEEK_OF_WEEK_BASED_YEAR);
    int year = date.get(IsoFields.WEEK_BASED_YEAR);
    System.out.printf("%d-W%02d %d-W%02d%n", date.getYear(), week, year, week);
}
```

**新增输出**

```text
2018-W01 2019-W01
2019-W01 2019-W01
2019-W01 2020-W01
```

第一列同时犯了两种错。相邻的前两天被拆开，相隔近一年的后两天反而合并。第二列解决了这两个问题。手算时可以找该周的星期四，它所在的日历年就是这一周所属的 ISO 周年。

我的报表会同时落下周一的实际日期。对账时即便另一套系统显示的周号不同，仍可直接比较它覆盖的七个本地日期。

## 资料与延伸阅读

- [Java SE 17 · IsoFields](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/time/temporal/IsoFields.html)
- [纽约换钟日到底有多少小时](/zh/blog/java-workshop-dst-hours/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [把负时间戳拆成秒与毫秒](/zh/blog/java-workshop-epoch/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

周年与周号一起保存，单独一列周号每年都会碰撞。

## 思考

若周报使用日历年拼接 ISO 周号，跨年那几天的订单可能落到哪一份错误的报表里？
