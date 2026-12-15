---
title: "Grouping December orders by ISO week-based year"
description: "A December order turns up next year. The ISO week calendar has an alibi. A weekly report can assign late-December orders to the next week-based year. Use the week calendar for both parts of the key."
pubDate: 2026-04-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "十二月底的订单怎么跑进了下一年？翻翻 ISO 周历。周报在跨年时可能把十二月底的订单放进下一周年，分组键要从同一套周规则取年份。"
---

Archive date 2026-04-07. First published on 2026-12-12.

A weekly report can assign late-December orders to the next week-based year. Use the week calendar for both parts of the key.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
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

## Check the output

```text
2020
2020
2021
```

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Splitting pre-epoch millisecond timestamps](/blog/java-workshop-epoch/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

Store the week-based year with the week number. A week number alone repeats every year.

## A question to consider

Build a weekly report key from the calendar year and ISO week number. Which report could receive a New Year order by mistake?
