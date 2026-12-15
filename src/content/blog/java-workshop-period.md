---
title: "Adding one calendar month to a billing date"
description: "Walk the same number of days from February and March. Where do you land? A subscription renews by calendar month. Check month-end dates in leap years and ordinary years."
pubDate: 2026-08-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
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

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Bucketing negative event offsets](/blog/java-workshop-floor-bucket/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Clamping to month end loses the original day. Retain the contractual anchor across repeated renewals.

## A question to consider

Starting at the end of January, do two one-month additions land on the same March date as adding two months at once?
