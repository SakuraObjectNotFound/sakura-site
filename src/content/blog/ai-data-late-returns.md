---
title: "Why two daily reports disagree about yesterday’s book returns"
description: "Five library events let you define a business day, replay a late return, and check whether a corrected report counted one book twice."
pubDate: "2026-12-27"
ai: {"kind": "roles"}
tags: ["AI", "Data Engineering", "Metrics"]
featured: false
draft: false
summaryZh: "用五条还书记录定清事件时间、去重键和日报截止点，再查一次补发有没有把同一本书算两遍。"
---

Yesterday's return count is two on the meeting room projector and one on the sheet pinned to the wall. The duty librarian puts the reports side by side. Both say “June 1 Daily Returns.” Even the library name in the top corner is identical.

Here's a data engineering project you can build in a spreadsheet. Recreate both sheets for this imaginary library. Someone holding the old copy should be able to locate its replacement. Someone holding the new copy should be able to explain the extra book.

## Pick the action that counts as a return

A reader puts a book in the drop box. A machine scans the barcode. The lending system confirms the return. A librarian wheels the book back to its shelf the next morning. All four actions could have timestamps. A person planning shelving shifts might want to know how many books came in yesterday. Someone checking loan records might care when each return was completed.

For this exercise, count returns successfully confirmed by the lending system. Each transaction covers one physical copy. Track failed attempts separately. Use library local time, including midnight at the start of June 1 and excluding midnight at the start of June 2. The lending system gives each successful return a unique event ID and keeps it on retransmission. Put those rules above the table before anyone reaches for the book barcode as an event ID.

Make a tiny input sheet. The lending system supplies the event time. The reporting database records the arrival time. A disconnected terminal and a long wait in transit could both cause a delay. These columns tell you how long it was.

| Event | Copy | Result | Event time | Arrival time |
| --- | --- | --- | --- | --- |
| 11 | A | Success | June 1, 17:20 | June 1, 17:21 |
| 12 | B | Failed | June 1, 22:00 | June 1, 22:00 |
| 13 | B | Success | June 1, 23:58 | June 2, 08:12 |
| 14 | C | Success | June 2, 00:00 | June 2, 00:01 |
| 13 | B | Success | June 1, 23:58 | June 2, 08:16 |

## Hide two rows from the printer

Suppose the printer makes a preliminary report every morning at eight. Cover the rows that arrived after 08:00 on June 2. At eight the printer can see 11, 12 and 14. The attempt in 12 failed. Event 14 belongs to the new day by the smallest possible margin on this clock. The printer returns one. Save this version and label it “Reporting date June 1, data through June 2 at 08:00, preliminary.”

Run the calculation again at 08:30 before the morning meeting. The return of B has made it in, with a second copy of event 13 close behind. Compare the copy ID, event time and result. They agree. Under our rule the two messages count once. The projector shows two, with events 11 and 13 available for inspection. Call this version 2 and add “Event 13 arrived at 08:12, adding one successful return to June 1.” Keep the 08:16 arrival in the raw log to investigate the retransmission.

Ask an AI assistant for a one-line explanation. If it says another book was returned at eight in the morning, point to the event time column. If it says someone borrowed B twice, ask for the second loan record. This report covers returns. Keep the explanation within that boundary.

## Run the 08:30 job one more time

Take a blank sheet for the downstream total. The preliminary report sends one. Write one. Version 2 sends two, the entire count through 08:30. Erase the one and write two. If you add every number that comes in, the page will say three. Send version 2 again and you'll get five. Save the incorrect sheet for the demonstration. A reviewer can see at a glance whether it's safe to run the job twice.

A summary table could locate the same cell by library, reporting date and metric ID, allowing only a newer version to replace the value. Keep a separate history with the arrival cutoff, rule version, included event IDs and publication time. A delayed older version mustn't overwrite a newer one. If the same event ID names B in one message and C in another, set the conflict aside for inspection. Silently keeping the last row destroys a clue.

Ask the people who use the report when they need to close the books. In this exercise we check once more at noon the following day and create a separate correction record for later arrivals. Streaming documentation uses the word *watermark* for an estimate of progress through event time. The noon cutoff is a library decision. Neither guarantees there will be no late arrival at 12:01. Give the person who handles those late records a line in your project notes.

## Sources

- [Apache Beam model basics on event time and watermarks](https://beam.apache.org/documentation/basics/)
- [Apache Beam Programming Guide on late data and triggers](https://beam.apache.org/documentation/programming-guide/#handling-late-data)

## Reflections

The sheet on the wall does something a live dashboard can struggle to do. After the meeting it can still show what the duty librarian saw at eight. I'd like to keep that copy for whoever pressed Print, even as the report gets easier to refresh.

## A question to consider

Copy A comes back in the afternoon, goes out again that evening and returns before closing. Each return has its own event ID. The director now asks how many distinct physical copies came back yesterday. Which rule above the table changes? What figures would you keep on the two reports?
