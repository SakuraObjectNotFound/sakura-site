---
title: "Measuring a local day across a clock change"
description: "New York changes its clocks. The timesheet requests a recount. A daily quota resets at local midnight. Elapsed time between consecutive midnights changes around clock transitions."
pubDate: 2026-03-21
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "纽约的钟一拨，今天的工时表就值得再看一眼。日配额在当地午夜重置，两个相邻午夜之间的实际时长可能改变。"
---

Archive date 2026-03-21. First published on 2026-12-12.

A daily quota resets at local midnight. Elapsed time between consecutive midnights changes around clock transitions.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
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

## Check the output

```text
23
25
24
```

## Putting two identical clock readings in order

Two entries on the New York duty sheet both say 01:30 on November 3, 2024. Deduplicating their labels loses an event. I asked the zone rules for every valid offset at that wall time and placed both entries on a timeline.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
var zone = ZoneId.of("America/New_York");
var wall = LocalDateTime.parse("2024-11-03T01:30");
for (var offset : zone.getRules().getValidOffsets(wall))
    System.out.println(offset + " " + wall.toInstant(offset));
var gap = LocalDateTime.parse("2024-03-10T02:30");
System.out.println(zone.getRules().getValidOffsets(gap).size());
```

**Additional output**

```text
-04:00 2024-11-03T05:30:00Z
-05:00 2024-11-03T06:30:00Z
0
```

The two autumn readings are an hour apart in UTC. The spring entry lies in the skipped interval and has zero valid offsets. A date and a clock reading can describe two instants, or none.

For an event that already happened I keep the instant and original zone. For a booking I offer both offsets during a repeat and request a different time in a gap. I bound daily reports by consecutive local midnights and assign the end boundary to the next day.

## Sources and further reading

- [Java SE 17 · ZonedDateTime](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/time/ZonedDateTime.html)
- [Adding one calendar month to a billing date](/blog/java-workshop-period/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Keeping escaped path data in a download URL](/blog/java-workshop-uri-raw/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

Define resets on the local calendar and use elapsed instants to measure the interval.

## A question to consider

A report groups elapsed time into 24-hour windows from midnight. Which part of the next day slips into the 23-hour day in New York?
