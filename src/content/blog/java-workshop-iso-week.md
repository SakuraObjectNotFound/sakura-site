---
title: "Grouping December orders by ISO week-based year"
description: "A December order turns up next year. The ISO week calendar has an alibi. A weekly report can assign late-December orders to the next week-based year. Use the week calendar for both parts of the key."
pubDate: 2026-04-07
firstPublished: 2026-12-12
updatedDate: 2026-12-15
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

## December closes in next year's ledger

I need one ledger for every Monday-to-Sunday run of orders. I printed a mixed key beside a key whose year and week both follow ISO rules. The first Monday exposed an entire year's worth of ambiguity.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
for (String s : new String[]{"2018-12-31","2019-01-01","2019-12-30"}) {
    var date = LocalDate.parse(s);
    int week = date.get(IsoFields.WEEK_OF_WEEK_BASED_YEAR);
    int year = date.get(IsoFields.WEEK_BASED_YEAR);
    System.out.printf("%d-W%02d %d-W%02d%n", date.getYear(), week, year, week);
}
```

**Additional output**

```text
2018-W01 2019-W01
2019-W01 2019-W01
2019-W01 2020-W01
```

The first column splits two adjacent days and combines two dates nearly a year apart. The second fixes both failures. A useful manual check is to locate Thursday in the relevant week. Its calendar year is the ISO week-based year.

I keep the actual Monday date in the exported ledger. If another system displays a different week number, we can still reconcile the seven local dates covered.

## Sources and further reading

- [Java SE 17 · IsoFields](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/time/temporal/IsoFields.html)
- [Measuring a local day across a clock change](/blog/java-workshop-dst-hours/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Splitting pre-epoch millisecond timestamps](/blog/java-workshop-epoch/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

Store the week-based year with the week number. A week number alone repeats every year.

## A question to consider

Build a weekly report key from the calendar year and ISO week number. Which report could receive a New Year order by mistake?
