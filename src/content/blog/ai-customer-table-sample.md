---
title: "Can AI help with a spreadsheet formula while the customer list stays local?"
description: "Recreate a counting bug with five invented rows. See what survives removing names, changing fields and building a fresh example, then test locally."
pubDate: "2026-12-27"
ai: {"kind": "handbook"}
tags: ["AI", "Data", "Privacy"]
featured: false
draft: false
summaryZh: "用五行虚构记录重现一次重复计数。分清去掉姓名、改变字段和重新造样本各保留了什么，再回到受控环境验证。"
---

Before dragging a spreadsheet into a chat window, read the question out loud.

“If one customer calls three times in a day, how do I count just one caller on the daily report?”

You can stop moving the mouse now. Does anybody actually have to have called for you to explain the problem?

## Start with a blank workbook

Imagine preparing reports for a repair shop. Each record is one call. Dates have already been converted to the shop's local time. Count each customer ID once per day and start over the following day. Put calls without IDs in a separate pending count. To find the bug in a formula, invent five rows in a new file.

|Row|Local day|Customer code|Reason|
|---|---|---|---|
|1|Monday|A|Price inquiry|
|2|Monday|A|More details|
|3|Monday|B|Price inquiry|
|4|Tuesday|A|Follow-up|
|5|Tuesday|Leave empty|Repair|

“Leave empty” in row five means the cell contains nothing. Type those words into the cell and you've acquired a customer named Leave Empty. Drop the final column altogether. The formula has no use for it.

Monday has three calls and two customers. Tuesday has two calls, one known customer and one unresolved call. Add the daily counts of known customers and you get three customer-days. When the owner asks how many distinct known customers contacted the shop over both days, put a finger on A and another on B. That's it. Ask the AI for the two calculations separately.

Try three bad methods. Counting nonempty codes gives three on Monday. Deduplicating IDs across the workbook and crediting each to its first date gives zero on Tuesday. Treating a blank as another ID gives two on Tuesday. There's a reason somebody went to the trouble of leaving a cell empty and arranging for one person to call on two days.

## Who's still there after the names are gone?

What if you saved five real rows separately, removed names and phone numbers and changed customer IDs to letters? Imagine a note that still says “Early Monday, the island's only watch shop, collecting a century-old mantel clock.” Someone who knows the street might even know which way the door opens. Time, place and a distinctive object can jointly point to a person. Hide the notes column and the words still travel with the file.

The US National Institute of Standards and Technology discusses purpose, disclosure risk and ways of sharing data together in its guide to de-identifying government datasets. It cautions that tools that merely mask information can fall short. It's a useful way to examine the shop's choices. That publication authorizes no upload on the shop's behalf. If real IDs are replaced by codes and the shop keeps a key linking the two, that key also needs protection.

The A and B invented here have no real counterparts or lookup key. The relationships we preserved are repetition, a return on another day and a missing value. Even the dates are just days of the week. Follow your organization's rules on approved tools and send only text when words will do.

> Column A is the local date. Column B contains invented customer codes. An empty cell means unknown. Give me separate daily counts of distinct known customers and calls with unknown IDs. Work out these five rows by hand first. Then propose a formula for my spreadsheet version and explain what you consider blank.

Try a swap. Exchange rows one and four, carrying the day along with the rest of each row. Daily results should hold steady. If A suddenly appears only on Tuesday, check whether the formula treats the topmost row as the first call. Try sorting oldest first and newest first.

## Bring the formula back

Test on a copy where processing real records is permitted. Feed the formula the five rows you calculated by hand, then ask someone familiar with the log to pick a day to check. Suppose there were twenty calls, seventeen with IDs and three unresolved. The report shows fifteen distinct known customers. Count calls per ID. One person calling three times and fourteen calling once each would account for all seventeen. If everyone appears just once, look for the two missing rows.

Then the night shift tells you they enter a single space when they can't get an ID. Put a space in row five and run it again. If you gain a customer, the question has moved from counting distinct values to defining a blank. Ask the people entering calls whether a space always means unknown before cleaning it up. Even the significance of spaces around a code depends on local conventions.

Five rows haven't tested midnight across time zones, branches reusing the same numbers or one person with two IDs. For that last case, ask whoever manages customer records when two accounts count as the same person. Five thousand more rows won't supply that rule.

## Sources

- [NIST SP 800-188, De-Identifying Government Datasets: Techniques and Governance](https://csrc.nist.gov/pubs/sp/800/188/final)

## Reflections

The original three calls made me want to write three identical rows. When I put pencil to paper, I gave the third call to B. With nobody but A in the book, a formula that prints one every day could sail through. A tiny example needs a customer who's willing to contradict me.

## A question to consider

Two branches both start numbering cards at 001. One customer carries a card from each. Head office wants the daily count of distinct people served. Which rows would you add? What judgment would still be out of reach with both card numbers in hand?
