---
title: "Catch last quarter’s figures in an AI-assisted slide refresh"
description: "Give figures stable IDs across three sample slides and find stale numbers, unit changes and outdated speaker notes."
pubDate: "2026-12-21"
updatedDate: "2026-12-26"
firstPublished: "2026-12-21"
ai: {"kind":"guide","topic":"work"}
tags: ["AI Guide","Slides","Editorial","Workflows"]
featured: false
draft: false
summaryZh: "用三张虚构幻灯片练习给数字分配固定编号，找出过期数据、单位变化和讲者备注里的旧值。"
---

The cover now says Q4 and the bar chart is ready. The presenter reaches the summary and reads last quarter’s number from the notes. The screen says 76%. The audience hears 72%.

[The Palette project](https://huggingface.co/blog/ibm-research/palette-deck-building) explores how a model can follow a deck’s design language. In [the Leave a Nest account](https://openai.com/business/customer-stories/leave-a-nest), outdated material surfaced shortly before a talk. Assigning content checks and design work to separate passes makes each set of changes easier to inspect.

## Give the figure a name that survives a page move

Consider a fictional training report. The current completion register records 200 enrolments and 152 completions. Last quarter’s completion rate was 72%. Copy this table into your working document and reuse the metric ID as slides move.

| Metric ID | Location | Draft wording | Evidence | Decision |
| --- | --- | --- | --- | --- |
| finish.q4 | Overview title | 76% this quarter | 152 ÷ 200 | Keep |
| finish.q4 | Trend arrow | Up 4% | Difference between 76% and 72% | Write “up 4 percentage points” |
| finish.q4 | Summary notes | 72% this quarter | Current register | Change to 76% |

The trend slide still needs “72% last quarter”. Replacing every 72 would damage the baseline. For relative growth, `(76 − 72) ÷ 72` gives about 5.56%. This comparison assumes both rates use enrolments as the denominator. If last quarter counted only attendees, recalculate the two rates on a common basis before adding an arrow.

## Ask for a reconciliation table first

> Find every occurrence of each metric in headings, charts, footnotes and speaker notes. Record its location, exact sentence, reporting period, numerator, denominator and unit. Recalculate it using the supplied register. Flag unreadable areas for manual review. Keep the original draft and list proposed changes with reasons.

If the tool cannot access notes, export the text with slide titles. Spot-check the first heading and the final note to confirm coverage. A manually typed chart label can differ from the underlying data.

## Apply the design changes next

Ask the assistant to edit only the two approved lines and preserve display precision. Swap slides two and three, then request every occurrence of `finish.q4` again. You should find 76% this quarter, 72% last quarter and an increase of four percentage points. Open presenter view and read the summary notes aloud in their new position on slide two.

## Reflection

Replace every 72 with 76 and the slides will finally agree with the speaker. Last quarter will also have improved by four percentage points overnight. I would tag each figure with its quarter and denominator so the historical 72 survives the next edit.

## A question to consider

Last quarter’s completion rate counted everyone who enrolled. This quarter’s counted only those who attended the first class. Which group would you use for both quarters, and what counts would you ask the registrar for before plotting the comparison?
