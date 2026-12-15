---
title: "Adding one calendar month to a billing date"
description: "Walk the same number of days from February and March. Where do you land? A subscription renews by calendar month. Check month-end dates in leap years and ordinary years."
pubDate: 2026-08-11
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "同样走这么多天，二月和三月给出的答案一样吗？续费在每个自然月执行，月末生成的日期要同时覆盖闰年和普通年份。"
---

Archive date 2026-08-11. First published on 2026-12-12.

A subscription renews by calendar month. Check month-end dates in leap years and ordinary years.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
import java.time.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"2024-01-31","2025-01-31","2025-03-31"}) {
            System.out.println(LocalDate.parse(s).plusMonths(1));
        }
    }
}
```

## Check the output

```text
2024-02-29
2025-02-28
2025-04-30
```

## Where did the March reminder go?

A subscription starts on the final day of January. February looks fine, but the March reminder fires two days early. I compared a schedule advanced from the last run with one recalculated from the original agreement.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
var anchor = LocalDate.of(2024, 1, 31);
var cursor = anchor;
for (int month = 1; month <= 4; month++) {
    cursor = cursor.plusMonths(1);
    System.out.println(cursor + " " + anchor.plusMonths(month));
}
```

**Additional output**

```text
2024-02-29 2024-02-29
2024-03-29 2024-03-31
2024-04-29 2024-04-30
2024-05-29 2024-05-31
```

February has no thirty-first, so both paths land on the twenty-ninth. When March arrives, the moving cursor has lost all memory of day thirty-one. April and May demonstrate that the drift persists.

Try an April 30 start. Day thirty and the last day of the month diverge in May. I retain the start date, cycle number and an explicit end-of-month flag so a missed run can be reconstructed.

## Sources and further reading

- [Java SE 17 · Period](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/time/Period.html)
- [Measuring a local day across a clock change](/blog/java-workshop-dst-hours/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Bucketing negative event offsets](/blog/java-workshop-floor-bucket/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Clamping to month end loses the original day. Retain the contractual anchor across repeated renewals.

## A question to consider

Starting at the end of January, do two one-month additions land on the same March date as adding two months at once?
