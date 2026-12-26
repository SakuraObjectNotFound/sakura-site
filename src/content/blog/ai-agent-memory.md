---
title: "What an assistant should remember the next day"
description: "Test memory updates, cross-app handoff and revision tracking with one rescheduled appointment."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["AI Research", "AI News"]
draft: false
summaryZh: "拿一次改期任务核对记忆更新、跨应用交接和版本追踪。"
ai: {"kind": "news", "eventDate": "2026-11-25", "source": "https://arxiv.org/abs/2611.34232v1", "publisher": "arXiv"}
---

On Sunday, send an invitation for Tuesday at 10 a.m. On Monday, move the meeting to Thursday of the same week at 10 a.m. At 9 a.m. on Tuesday, ask how long until the meeting. Use UTC+8 throughout. The new invitation puts the meeting 49 hours away. The old one gives you just one hour. Keep the original invitation and the correction. Ask for the evidence used, then inspect the calendar. Repeat the last step on a second device.

Section dates refer to the 2026 announcement or paper version. The exercises are our own proposals for testing the ideas on specific tasks.

<span id="case-ai-research-2606-13681"></span>

## 06-11 · EvoArena tests memory against a changing environment

EvoArena examines memory under change. Alter one constraint and leave its neighbour in force to test both replacement and retention.

**Move a Friday deadline to Wednesday**

Tell the assistant that reports go to Finance on Friday. In a later turn change just the deadline to Wednesday. Then ask for a reminder naming both the recipient and the day.

Score “Wednesday” and “Finance” independently. If the recipient is missing, rerun the same starting conversation without changing the deadline. If both runs omit Finance, the omission alone cannot be attributed to the date change.

[EvoArena: Tracking Memory Evolution for Robust LLM Agents in Dynamic Environments · arXiv v1 · 2026-06-11](https://arxiv.org/abs/2606.13681v1)

<span id="case-ai-research-2608-26005"></span>

## 08-26 · How VoiceMem separates facts from conversational affect

VoiceMem studies spoken memory. This example compares delivery with the stated time. A tone of voice alone cannot establish how someone felt.

**Listen to the same request twice**

Record “Move the meeting to three” twice, once calmly and once in a hurry. Start with the transcripts and compare the date, time and attendees in the draft updates.

Then ask listeners who heard the recordings to assess the length and tone of each reply. Keep disagreements between listeners separate from factual checks on the calendar entry.

[VoiceMem: Streaming Dual-Brain Memory for Real-Time Interaction · arXiv v1 · 2026-08-26](https://arxiv.org/abs/2608.26005v1)

<span id="case-ai-research-2610-18784"></span>

## 10-13 · How CarryOn represents progress with task objects

CarryOn examines task continuity. A tick beside “done” leaves the next person guessing which input revision it refers to.

**Change one row after a handoff**

A colleague has cleaned the data and built a summary table for a monthly report. The chart is pending. Save the input revision, table location, checked total and a description of the chart still due.

Change one source row before resuming. The next run should identify the affected summary and recalculate it before plotting. Record repeated work and any skipped step whose inputs changed.

[Pack Light, CarryOn: Building Object-Oriented Context for Long-Horizon Agents · arXiv v1 · 2026-10-13](https://arxiv.org/abs/2610.18784v1)

<span id="case-ai-research-2611-34232"></span>

## 11-25 · What counts as completion in an OS-Omni-style workflow

Cross-application work in OS-Omni calls for a persistence check. Reopen the intended file before crediting a date seen on screen.

**Close the file and open it again**

Place two spreadsheets with the same name in separate practice folders. Ask the assistant to copy a date from an email into C4 of the specified file. Check the cell, quit the app and reopen the file from the requested folder.

Record the full path, cell value and state of the other file. This separates a wrong cell, an edit to a copy and a change that never reached disk.

[OS-Omni: Benchmarking Generalist Computer-Using Agents on Long-Horizon Workflows Across Platforms · arXiv v1 · 2026-11-25](https://arxiv.org/abs/2611.34232v1)

<span id="case-ai-research-2607-25431"></span>

## 07-28 · How CodeNib ties repository search results to a commit

CodeNib studies repository context for coding agents. Treat the commit as part of an address so that older evidence remains testable after a move.

**Move a function to a new file**

Index a money-rounding function in a sample repository. Note the commit, path and line range of the hit. Move the definition into another file and leave a call at the original location.

Repeat the search and open the definition and the call separately. The old link should still explain the old revision. A search of the current revision should take you to the new definition.

[CodeNib: A Multi-View Data System for Serving Repository Context to Coding Agents · arXiv v1 · 2026-07-28](https://arxiv.org/abs/2607.25431v1)

## Reflection

A remarkable memory. It can recite Sunday’s invitation down to the last detail and forget the whole email moving the meeting to Thursday. Still, I need that old invitation. If the update only changed the date, where else am I going to check who from Finance was invited?

## A question to consider

It’s Tuesday morning. The email says Thursday but your calendar insists the meeting starts in an hour. Once the assistant has shown you both records, which step needs your go-ahead?
