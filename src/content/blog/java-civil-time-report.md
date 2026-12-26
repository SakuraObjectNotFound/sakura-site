---
title: "Defining a reporting day across clock changes and New Year"
description: "Recover local dates from timestamps and test hourly buckets, months and reporting weeks with half-open ranges."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "JDK 17"]
draft: false
summaryZh: "从时间戳还原本地日期，用半开区间检查小时桶、自然月和周报。"
---
A late order has vanished from the daily report. Set the shop’s clock to New York on November 3, 2024. The clock shows 1:30 a.m. twice that morning. Which stretch of time belongs to the shop’s day?

Find the two boundaries first. Midnight at the start of November 3 is 04:00 UTC that day. The next local midnight is 05:00 UTC on November 4. That’s a 25-hour span. Add just 24 hours to the first boundary and the report closes at 11 p.m. local time.

Cover the second column and sort these three payments into two daily reports. All times in the first column are local to New York.

| Payment time | Report date |
| --- | --- |
| Nov 3, 23:59:59.999 | Nov 3 |
| Nov 4, 00:00:00.000 | Nov 4 |
| Nov 4, 00:00:00.001 | Nov 4 |

Use `start <= paidAt && paidAt < nextStart`. Work out each date’s start in the shop’s time zone before comparing instants. One payment lands in the earlier report and two in the next. The midnight payment appears exactly once. Even with microsecond precision there’s no need to guess the last instant of the day.

Start with the two UTC times behind 1:30 a.m. Then try New Year’s Day for the filenames and a millisecond before the epoch for the conversion. That gives you separate checks for a wrong calendar date and a wrong time unit.

[Download the Java 17 labs](/downloads/sakura-java-labs-20261215.zip). Open `java-workshop-dst-hours` for the clock change or `java-workshop-epoch` for the epoch example. In either directory, run `java Demo.java` and compare the result with `expected.txt`. Each section names its file. The full program supplies the setup for excerpts.

<span id="case-java-workshop-dst-hours"></span>

## Putting two identical clock readings in order

Two entries on the New York duty sheet both say 01:30 on November 3, 2024. Deduplicating their labels loses an event. I asked the zone rules for every valid offset at that wall time and placed both entries on a timeline.

```java
var zone = ZoneId.of("America/New_York");
var wall = LocalDateTime.parse("2024-11-03T01:30");
for (var offset : zone.getRules().getValidOffsets(wall))
    System.out.println(offset + " " + wall.toInstant(offset));
var gap = LocalDateTime.parse("2024-03-10T02:30");
System.out.println(zone.getRules().getValidOffsets(gap).size());
```

**Lines 4–6 of the full output**

```text
-04:00 2024-11-03T05:30:00Z
-05:00 2024-11-03T06:30:00Z
0
```

The offset `-04:00` puts the local clock four hours behind Coordinated Universal Time (UTC). Add four hours to 01:30 and you get `05:30:00Z` in the first line. Z means UTC. With `-05:00` you add five hours. The same clock reading now represents a moment a full hour later. The final 0 counts the valid offsets for 02:30 on March 10. The clock skipped that time in spring.

For an event that already happened I keep the instant and original zone. For a booking I offer both offsets during a repeat and request a different time in a gap. I bound daily reports by consecutive local midnights and assign the end boundary to the next day.

Complete example · `java-workshop-dst-hours/Demo.java`

Test a new order placed at 23:30 local time against two exclusive end times. Adding 24 hours to midnight closes the books at 23:00, too early to include it. The following local midnight still lets it in. Use that same instant to start the next report so there’s no gap at the handover.

<span id="case-java-workshop-iso-week"></span>

## December closes in next year's ledger

I need one ledger for every Monday-to-Sunday run of orders. I printed a mixed key beside a key whose year and week both follow ISO rules. The first Monday exposed an entire year's worth of ambiguity.

```java
for (String s : new String[]{"2018-12-31","2019-01-01","2019-12-30"}) {
    var date = LocalDate.parse(s);
    int week = date.get(IsoFields.WEEK_OF_WEEK_BASED_YEAR);
    int year = date.get(IsoFields.WEEK_BASED_YEAR);
    System.out.printf("%d-W%02d %d-W%02d%n", date.getYear(), week, year, week);
}
```

**Lines 4–6 of the full output**

```text
2018-W01 2019-W01
2019-W01 2019-W01
2019-W01 2020-W01
```

The first column splits two adjacent days and combines two dates nearly a year apart. The second fixes both failures. A useful manual check is to locate Thursday in the relevant week. Its calendar year is the ISO week-based year.

I keep the actual Monday date in the exported ledger. If another system displays a different week number, we can still reconcile the seven local dates covered.

Complete example · `java-workshop-iso-week/Demo.java`

<span id="case-java-workshop-epoch"></span>

## A millisecond lands in the wrong second

An interchange record has a whole second and an offset from zero through 999 milliseconds. I deliberately paired a truncating quotient with a nonnegative remainder to see what that innocent-looking fix changes.

```java
import java.time.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"-1","0","1001"}) {
            System.out.println(Instant.ofEpochMilli(Long.parseLong(s)).getEpochSecond());
        }

        for (long ms : new long[]{-1001, -1000, -1, 1}) {
            long s = Math.floorDiv(ms, 1000);
            long r = Math.floorMod(ms, 1000);
            long mixed = ms / 1000 * 1000 + r;
            System.out.println(s + " " + r + " " + (mixed - ms));
            if (Instant.ofEpochSecond(s, r * 1000000).toEpochMilli() != ms)
                throw new AssertionError(ms);
        }
    }
}
```

```text
-1
0
1
-2 999 1000
-1 0 0
-1 999 1000
0 1 0
```

The first three lines give whole seconds only. The first instant, one millisecond before the epoch, falls in second −1. The next four lines have three columns each, giving the whole second, the millisecond offset and the error in milliseconds.

Find `-1 999 1000`. The input was −1 millisecond, which we can write as −1000 + 999. Java integer division gives 0 for `-1 / 1000`. Pair that 0 with 999 and we jump from one millisecond before the epoch to 999 after it, a full second late. A test at exactly minus one second would miss this bug.

I check both round-trip equality and the offset range. A permissive consumer can normalize negative offsets and pass a round trip even though the next system refuses that representation.

Complete example · `java-workshop-epoch/Demo.java`

<span id="case-java-workshop-duration-part"></span>

## When a countdown reaches zero

Our queue reports minutes remaining. Fifty-nine seconds early and fifty-nine seconds late can both appear as zero. I put readings on either side of the deadline next to a wait that crosses an hour.

```java
for (long sec : new long[]{-61, -59, 0, 59, 3661}) {
    var d = Duration.ofSeconds(sec);
    System.out.println(sec + " " + d.toMinutes() + " "
        + d.toMinutesPart() + " " + d.isNegative());
}
```

**Lines 4–8 of the full output**

```text
-61 -1 -1 true
-59 0 0 true
0 0 0 false
59 0 0 false
3661 61 1 false
```

Whole minutes truncate toward zero, dropping the direction of subminute waits. The last row keeps the sign but separates 61 elapsed minutes from minute one of the current hour. A field named minutes alone invites the next maintainer to guess.

I decide expiry before formatting. With an exclusive deadline, zero and negative durations both count as expired. The display can then distinguish less than a minute remaining from an overdue ticket.

Complete example · `java-workshop-duration-part/Demo.java`

<span id="case-java-workshop-period"></span>

## Where did the March reminder go?

A subscription starts on the final day of January. February looks fine, but the March reminder fires two days early. I compared a schedule advanced from the last run with one recalculated from the original agreement.

```java
var anchor = LocalDate.of(2024, 1, 31);
var cursor = anchor;
for (int month = 1; month <= 4; month++) {
    cursor = cursor.plusMonths(1);
    System.out.println(cursor + " " + anchor.plusMonths(month));
}
```

**Lines 4–7 of the full output**

```text
2024-02-29 2024-02-29
2024-03-29 2024-03-31
2024-04-29 2024-04-30
2024-05-29 2024-05-31
```

February has no thirty-first, so both paths land on the twenty-ninth. When March arrives, the moving cursor has lost all memory of day thirty-one. April and May demonstrate that the drift persists.

Try an April 30 start. Day thirty and the last day of the month diverge in May. I retain the start date, cycle number and an explicit end-of-month flag so a missed run can be reconstructed.

Complete example · `java-workshop-period/Demo.java`

<span id="case-java-workshop-floor-bucket"></span>

## The first service starts at second fifteen

An ordinary minute bucket starts at second zero. Our sampler starts fifteen seconds later. Shifting the labels on a chart leaves the underlying groups unchanged, so I check which side contains seconds fourteen and fifteen.

```java
for (long t : new long[]{-46, -45, 14, 15, 74, 75}) {
    long relative = t - 15;
    long id = Math.floorDiv(relative, 60);
    long start = id * 60 + 15;
    System.out.println(t + " " + start + " " + (t - start));
}
```

**Lines 4–9 of the full output**

```text
-46 -105 59
-45 -45 0
14 -45 59
15 15 0
74 15 59
75 75 0
```

Each row contains the event, the start and the offset. Fourteen still belongs to the bucket beginning at minus forty-five. Subtract the origin before taking the floor, then add it back. Every start now precedes or equals the event and every offset is below sixty.

I give neighboring buckets inclusive starts and exclusive ends and check that 75 appears once. For extreme timestamps I also check subtraction overflow. Floor division cannot repair a wrapped input.

Complete example · `java-workshop-floor-bucket/Demo.java`

<span id="case-java-workshop-floor-slot"></span>

## Further practice · Three occupants of the same slot

An eight-slot array holds the latest messages. Message 2 goes into slot 2. One lap later 10 takes its place. Another lap and 18 overwrites 10. Just then a reader asks for message 2. How can the program tell it’s missing when the slot is full?

```java
long[] tag = new long[8];
for (long seq = 0; seq <= 18; seq++)
    tag[Math.floorMod(seq, tag.length)] = seq;
for (long wanted : new long[]{2, 10, 11, 18}) {
    int slot = Math.floorMod(wanted, tag.length);
    System.out.println(wanted + " " + slot + " " + (tag[slot] == wanted));
}
```

**Lines 4–7 of the full output**

```text
2 2 false
10 2 false
11 3 true
18 2 true
```

After writes zero through eighteen, only eleven through eighteen survive. Two, ten and eighteen share remainder two. Only the last tag matches. Modulo chooses an address and the tag tells us whether that address still holds the requested generation.

I initialize empty slots to an invalid sequence so default zeros cannot impersonate message zero. This example finishes writing before reading. Concurrent readers need the tag and payload published together.

Complete example · `java-workshop-floor-slot/Demo.java`

## Sources

- [Java SE 17 · Instant](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/time/Instant.html)
- [Java SE 17 · Duration](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/time/Duration.html)
- [Java SE 17 · ZonedDateTime](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/time/ZonedDateTime.html)
- [Java SE 17 · Period](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/time/Period.html)
- [Java SE 17 · IsoFields](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/time/temporal/IsoFields.html)
- [Java SE 17 · Math](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Math.html)

## Reflection

The daily report can lose an hour and still arrive bang on time. On a quiet night even the total looks right. My test shop needs one dependable night owl with strict instructions to turn up at 23:30.

## A question to consider

Our night owl comes in early. One receipt from November 3, 2024 in New York reads 01:10 (−05:00). The other reads 01:50 (−04:00). Put the payments in order using the method in the article. How far apart were they?
