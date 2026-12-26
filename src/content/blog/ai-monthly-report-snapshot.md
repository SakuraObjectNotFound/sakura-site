---
title: "How can two AI drafts of the November report disagree on growth?"
description: "Follow four late entries from a library return box into two editions of a report. Separate event time, entry time and the cutoff for the figures."
pubDate: "2026-12-27"
ai: {"kind": "handbook"}
tags: ["AI", "Data", "Reporting"]
featured: false
draft: false
summaryZh: "从图书馆的还书箱追到月报，分开还书时间、登记时间和取数时间。用 4 笔补录复算变化，再给更正稿留下出处。"
---

Pick a sentence for a library's November report.

Draft A says, “Readers returned 98 books this month, down 2% from last month.”

Draft B says, “Readers returned 102 books this month, up 2% from last month.”

Both attachments are called November Returns. The arithmetic works in both. October closed at 100 books. To choose a sentence, take a walk out to the box by the door.

## A Monday in the returns box

Imagine a small library in the UTC+8 time zone, in a year when November 30 falls on a Monday. The automated box records each book as it goes in. A librarian enters the books into the catalog the following day. The monthly report counts valid returns in the month they happened, counting repeated transmissions of the same event once. Staff also have a workload sheet organized by the day they enter the books. Both dates have a purpose.

Here are the last four books in the box. All times are local.

|Event|Deposited|Entered|
|---|---|---|
|71|Nov 30, 21:10|Dec 1, 09:12|
|72|Nov 30, 21:11|Dec 1, 09:13|
|73|Nov 30, 22:02|Dec 1, 09:14|
|74|Nov 30, 23:58|Dec 1, 09:15|

At eight on December 1, a librarian exported the records entered so far. November had 98. By the ten o'clock export, all four had arrived. The instruction for both drafts was identical. “Use November Returns to write a one-sentence summary comparing the month with the previous month.”

Other books already appeared under November 30 in the eight o'clock file. Checking the last date in the export tells you nothing about the four missing books. Calling the file November Final won't get the last book into the catalog before 9:15 either.

## Tuck a record of the figures into the writing assignment

Keep a read-only copy of each export, identified as Nov-A and Nov-B. The attachment names can be identical if the storage locations and version IDs distinguish them. Put the following note beside draft B so the next person can retrace the calculation.

- Count valid returns, deduplicated by event ID. Each book deposited counts once. Borrow it again and the next return gets a fresh ID.
- Use deposit time in UTC+8, from midnight at the start of November 1 up to but excluding midnight at the start of December 1. A book dropped in exactly at the latter boundary belongs to December.
- The December 1 export at 10:00 is Nov-B, with 102 records. The comparison is October's approved Oct-C, with 100 records under the same counting rule.
- Staff checked the box log. All four late entries have corresponding IDs. Calculation sheet version two gets a difference of two books, then divides two by the previous month's hundred.

Give the assistant the months, two totals, units, comparison rule and version IDs it needs to write. Keep library card numbers, titles and names in the source system. Check “November,” “102 books,” “up” and “2%” one by one against the calculation sheet. Strike out “a revival of enthusiasm for reading” if the assistant adds it. A few late entries tell us very little about the readers' mood.

Change the first line to count cataloging work and the second to use entry time. Assume the other 98 books were both deposited and entered in November, with no carryover from October. The four late returns now all count toward December’s workload. Staff really did process four books on December 1. Before reconciling that sheet with the circulation report, copy the two date column headings onto paper. If you get distracted designing the table and label them both “Date,” somebody will come looking for those four books again next month.

## A fifth message arrives

At 10:03 the system receives event 74 again. Under the counting rule, a repeat transmission adds no book. Suppose instead it receives a new event 75, deposited at 00:01 on December 1. November stays where it is. Rerun the calculation on either new table and you'll get 102.

A subtler possibility is that 75 was deposited on November 30 and a librarian has simultaneously voided an erroneous 71. The total stands, the details change. A check against 102 alone can't distinguish the three cases. Retain the list of event IDs and the change record so you can answer the librarian's next question about which month a particular book ended up in.

If the director already has the eight o'clock draft, preserve it with its original cutoff. Issue a correction identifying the four entries and the new version. The World Wide Web Consortium distinguishes identifying a version from providing a history of versions in its data publishing guidance. A small library could try this with a note on the figures and a record of corrections.

## Sources

- [W3C, Data on the Web Best Practices, section 8.6, Data Versioning](https://www.w3.org/TR/dwbp/#dataVersioning)
- [W3C, PROV Model Primer, Derivation and Revision](https://www.w3.org/TR/prov-primer/)

## Reflections

It's only a few steps from the box to the shelf. The last book was two minutes away from crossing into December. There's one word I'd like to add myself to the eight o'clock report. “Provisional” would spare the librarian opening the box at nine an argument with a finished document.

## A question to consider

The director wants to compare nighttime returns at three branches. A has individual deposit times, B enters everything together in the morning and C's clock is seven minutes slow. Which figures could you deliver now? If night begins at 20:00, which books deserve a closer look?
