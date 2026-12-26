---
title: "How does a 2025 reading end up in 1970?"
description: "Read one integer as milliseconds and nanoseconds, then see how rounding to seconds can merge two temperature readings."
pubDate: "2026-12-27"
tags: ["Energy cloud", "InfluxDB", "UTC"]
featured: false
draft: false
summaryZh: "同一串整数按毫秒和纳秒各读一次，再看舍掉小数怎样让同一秒的两笔温度挤在一起。"
---

`1751335200000`.

Hand the slip to a backend developer and they’ll probably count digits. Thirteen looks like milliseconds. The InfluxDB write endpoint already has an agreed way to read the number.

Suppose it came from a simulated inlet probe. A handover note specifies milliseconds since midnight UTC on 1 January 1970. Yet the temperature table for the sampling day has no sign of 26 °C. Present the slip twice, once with the note and once with the unit folded out of view.

## Stop at seconds on the way

One second contains a thousand milliseconds, a million microseconds or a billion nanoseconds. Divide the slip by a thousand to get `1751335200` seconds, or 1 July 2025 at 02:00:00 UTC. Check locally in a browser console if you like. A JavaScript Date takes milliseconds when given one numeric argument.

```js
new Date(1751335200000).toISOString()
```

Now fold the unit out of sight. We’re sending line protocol to `/api/v2/write` on InfluxDB OSS 2.x. With no precision specified it reads integer timestamps in nanoseconds. Divide by one billion and only `1751.3352` seconds remain. Twenty-nine minutes account for 1,740 seconds, leaving 11.3352. We’re still in the first half hour of New Year’s Day 1970.

This arithmetic identifies the interpreted instant. A test bucket retaining only 30 days of data can reject a point decades out of bounds. Even a search back in 1970 may find nothing. Check the write response for retention errors first.

A display at UTC+8 will show the correct instant as ten that morning. Convert back to UTC and it is still two. Display zones change the clock face while leaving the instant alone. Separate a discrepancy of several hours from one of several decades before investigating time zones.

## Two ways to hand over the slip

Use measurement `air`, cabinet and probe tags, a temperature field and a final sampling timestamp. The two simulated requests below are alternatives. The precision line belongs in the request parameters. Only the next line is the body.

```text
precision=ms
air,cab=A,probe=inlet celsius=26.0 1751335200000

precision=us
air,cab=A,probe=inlet celsius=26.0 1751335200000000
```

The second uses microseconds and a number a thousand times larger. Both identify the same instant. Change just the parameter and the original number represents a little over 1.75 million seconds, landing on 21 January 1970. When a team adopts microseconds, ask who multiplies by a thousand.

Two helpful programs might both convert. If the collector already did it and the writer multiplies again, the result travels far from the original date and can exceed the writable range. Keep the round hour above as a test sample. Record numbers with units before sending and after parsing, then convert both back to dates. Two in the morning is easier to recognise than a row of zeros.

## The clock is right but two samples won’t fit

The same probe reports 26 degrees at 100 milliseconds past the hour and 27 at 900 milliseconds. Divide the milliseconds by a thousand, round down and write in seconds. Both become `1751335200`. The date is correct and there’s room for only one point.

In this version a measurement, complete tag set and timestamp identify a point. Another write there combines the field sets, with the later write winning conflicts. Write 26 and then 27 and only 27 remains for temperature. A quality flag present only in the first reading can survive alongside the second temperature. List the fields and you may find a combination nobody ever reported.

Milliseconds distinguish our two readings. If the source supplies only whole seconds, appending six zeros cannot restore order. Ask for finer sampling times or keep the original events separately. Today we lost a unit. Tomorrow we may be missing a time nobody ever measured.

## Sources

- [InfluxDB OSS 2.x · Line protocol, timestamps and duplicate points](https://docs.influxdata.com/influxdb/v2/reference/syntax/line-protocol/)
- [MDN · JavaScript Date constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/Date)
- [InfluxDB OSS 2.x · Write API parameters](https://docs.influxdata.com/influxdb/v2/api/write/)
- [InfluxDB OSS 2.x · Troubleshoot writes](https://docs.influxdata.com/influxdb/v2/write-data/troubleshoot/)

## Reflections

Thirteen tidy digits look so much more authoritative than a handwritten date. Fold two lowercase letters out of view and more than fifty years go missing. I’d write the unit outside the box first so a narrow box can’t squeeze it out again.

## A question to consider

Two further readings arrive from the same probe on the same date at 02:00:00.100100 and 02:00:00.100900. How many microseconds apart are they? Round down to milliseconds and convert back to microseconds. Can the result recover the order? Add one testable requirement to the handover.
