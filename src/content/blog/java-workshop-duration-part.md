---
title: "Reading the minute field from a duration"
description: "Two hours and five minutes. Should a method return 5 or 125? A player renders duration as hours, minutes and seconds. The minute field diverges from total minutes after an hour."
pubDate: 2026-09-12
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "两小时零五分，到底是 5 分钟还是 125 分钟？播放时长显示成时分秒，超过一小时后，分钟位和总分钟会出现分歧。"
---

Archive date 2026-09-12. First published on 2026-12-12.

A player renders duration as hours, minutes and seconds. The minute field diverges from total minutes after an hour.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
import java.time.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"PT61M","PT2H","PT59M"}) {
            System.out.println(Duration.parse(s).toMinutesPart());
        }
    }
}
```

## Check the output

```text
1
0
59
```

## When a countdown reaches zero

Our queue reports minutes remaining. Fifty-nine seconds early and fifty-nine seconds late can both appear as zero. I put readings on either side of the deadline next to a wait that crosses an hour.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
for (long sec : new long[]{-61, -59, 0, 59, 3661}) {
    var d = Duration.ofSeconds(sec);
    System.out.println(sec + " " + d.toMinutes() + " "
        + d.toMinutesPart() + " " + d.isNegative());
}
```

**Additional output**

```text
-61 -1 -1 true
-59 0 0 true
0 0 0 false
59 0 0 false
3661 61 1 false
```

Whole minutes truncate toward zero, dropping the direction of subminute waits. The last row keeps the sign but separates 61 elapsed minutes from minute one of the current hour. A field named minutes alone invites the next maintainer to guess.

I decide expiry before formatting. With an exclusive deadline, zero and negative durations both count as expired. The display can then distinguish less than a minute remaining from an overdue ticket.

## Sources and further reading

- [Java SE 17 · Duration](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/time/Duration.html)
- [Splitting pre-epoch millisecond timestamps](/blog/java-workshop-epoch/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Checking halfway cases in decimal rounding](/blog/java-workshop-round-even/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

Use component values for the clock display and totals for quotas. Give them different field names.

## A question to consider

Display one hour and one minute as both total minutes and a clock minute field. What goes in each?
