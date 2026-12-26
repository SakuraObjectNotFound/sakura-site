---
title: "Replay a tool call that crosses midnight"
description: "Two time zones both say “tomorrow.” Do they mean the same date? Replay a calendar tool call with pencil and paper."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "lab"}
tags: ["AI Practice Lab", "AI"]
featured: false
draft: false
summaryZh: "两个时区都说「明天」，说的是同一天吗？在纸上重放会议助手的一次日历查询。"
updatedDate: "2026-12-26"
---

## One instant on two calendars

A calendar lookup accepts a single date. You receive `2026-02-03T17:30:00Z`. What would go wrong if you copied the leading `2026-02-03` straight into the tool?

The final Z means the time is in UTC. The calendar uses UTC+08:00, so move forward eight hours. Starting from February 3 at 17:30, reaching midnight takes six hours and thirty minutes. The remaining hour and a half puts you at 01:30 on February 4. Pass `2026-02-04` as `date`. Keep the original time and zone for anyone checking the calculation. Try 15:59Z on the same day. Adding eight hours gives 23:59, still February 3.

## Put two requests either side of midnight

Replace the assistant with a local function to isolate the date conversion. Save this as `day_test.py` and run `python day_test.py` under Python 3.13. Every input is UTC. The function accepts timestamps with no offset suffix and appends the UTC marker itself. Column two is a fixed offset for the target calendar.

```python
from datetime import datetime, timedelta, timezone

def day(instant, offset):
    utc = datetime.fromisoformat(instant + "+00:00")
    local = utc.astimezone(timezone(timedelta(hours=offset)))
    return local.date().isoformat()

cases = [
    ("2026-02-03T15:59:59", 8, "2026-02-03"),
    ("2026-02-03T16:00:00", 8, "2026-02-04"),
    ("2026-02-03T17:30:00", -8, "2026-02-03"),
    ("2026-12-31T16:00:00", 8, "2027-01-01"),
]
for instant, offset, expected in cases:
    value = day(instant, offset)
    assert value == expected, (instant, offset, value)
    print(instant, offset, value)
```

```text
2026-02-03T15:59:59 8 2026-02-03
2026-02-03T16:00:00 8 2026-02-04
2026-02-03T17:30:00 -8 2026-02-03
2026-12-31T16:00:00 8 2027-01-01
```

The first two instants differ by one second and the arguments differ by a day. Replace the last line of the function with `return utc.date().isoformat()`. The second assertion fails even on a machine set to UTC+8 because the test specifies its own time zones.

## Whose tomorrow?

At 17:30 UTC on 3 February, a colleague at UTC+8 has passed midnight. The requester at UTC−8 is still on 3 February. For that requester, all of tomorrow runs from midnight on 4 February to midnight on the fifth. The target calendar sees 16:00 on the fourth through 16:00 on the fifth.

Looking up only the fourth misses the first sixteen hours of the fifth. If the calendar returns every event active on a given day, query both dates. A meeting from 23:00 on the fourth to 01:00 on the fifth in UTC+8 appears twice. Keep one copy using its occurrence ID.

For events with duration, require overlap. Keep an event when `event start < query end` and `event end > query start`. A meeting ending exactly at 16:00 on the fourth drops out. If the tool returns events by start date only, look back for earlier starts that run into the window. Keep the original question, zone and interval for review. For cities observing daylight saving, calculate both endpoints with a named zone. Fixed offsets are for this exercise.

[Python date and time types](https://docs.python.org/3.13/library/datetime.html)

[MCP · Tools · 2025-11-25](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/2025-11-25/docs/specification/2025-11-25/server/tools.mdx)

[AI Practice Lab](/ai/lab/)

## Reflections

“Tomorrow” at UTC−8 borrows the end of the fourth and the beginning of the fifth on a UTC+8 calendar. No amount of careful formatting will fit that day into one date box. I would show the start and end in both zones, one row for each person.

## A question to consider

Keep the two fixed offsets. Your colleague at UTC−08:00 schedules a meeting for 8 p.m. on February 4, their time. You’re sending the invitation from UTC+08:00. Could “See you on the evening of the 4th” get both of you there on time? Write the date and time for each of you.
