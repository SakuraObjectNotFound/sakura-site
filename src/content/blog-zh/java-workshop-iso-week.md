---
title: "年末订单怎样落到 ISO 周年"
description: "十二月底的订单怎么跑进了下一年？翻翻 ISO 周历。周报在跨年时可能把十二月底的订单放进下一周年，分组键要从同一套周规则取年份。"
pubDate: 2026-04-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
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

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [把负时间戳拆成秒与毫秒](/zh/blog/java-workshop-epoch/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

周年与周号一起保存，单独一列周号每年都会碰撞。

## 思考

若周报使用日历年拼接 ISO 周号，跨年那几天的订单可能落到哪一份错误的报表里？
