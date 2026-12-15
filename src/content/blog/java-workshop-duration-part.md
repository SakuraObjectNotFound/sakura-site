---
title: "Reading the minute field from a duration"
description: "Two hours and five minutes. Should a method return 5 or 125? A player renders duration as hours, minutes and seconds. The minute field diverges from total minutes after an hour."
pubDate: 2026-09-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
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

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Checking halfway cases in decimal rounding](/blog/java-workshop-round-even/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

Use component values for the clock display and totals for quotas. Give them different field names.

## A question to consider

Display one hour and one minute as both total minutes and a clock minute field. What goes in each?
