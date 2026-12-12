---
title: "Turn a follow-up email into an action list"
description: "Friday appears in the email. Has the printer agreed to deliver that day? Ask the assistant to put the evidence next to each task so you can check."
pubDate: 2026-01-15
firstPublished: 2026-12-12
ai: {"kind": "guide", "topic": "prompts"}
tags: ["AI Guide", "Prompting"]
featured: false
updatedDate: 2026-12-12
draft: false
summaryZh: "邮件里写了“周五交货”，印刷厂却还没答复。让助手把每项任务和原句放在一起，检查谁真正答应了什么。"
---

Read this fictional email once and mark the commitments you could safely put on a calendar.

> Please have Lin check the poster dimensions before Tuesday. We’re waiting for the printer to confirm whether delivery on Friday is possible. We’ll decide who signs the budget at the next meeting.

## Ask for evidence in every row

Send this instruction with the email. The final sentence gives the assistant a way to handle gaps.

> Use one row per task. Include the task, owner, date, status and the words that justify the status. Mark an explicit agreement as confirmed and a request to do work as assigned. Keep proposed dates in the date column and mark their status as pending. Write “undecided” wherever the email leaves a detail open.

## Check the table

| Task | Owner | Date | Status | Evidence |
|---|---|---|---|---|
| Check dimensions | Lin | Before Tuesday | Assigned | have Lin check |
| Deliver posters | Printer | Friday | Pending | waiting for the printer to confirm |
| Sign budget | Undecided | Undecided | Pending | decide who signs the budget at the next meeting |

The next meeting is when the team will choose a signer. The email leaves the signing date open.

## Change a single sentence

Replace the second sentence with “The printer has confirmed Friday delivery in writing.” Run the prompt again. Only the status and evidence in the delivery row should change. Keep both emails as test cases for your next revision.

## Sources

- [Brown et al. · Language Models are Few-Shot Learners · 2020-05-28](https://arxiv.org/abs/2005.14165)
- [More guides on this topic](/ai/guides/#prompts)

## Reflections

At first I worried about a task going missing. Looking at the calendar, I worry just as much about an extra date. A tentative Friday can turn into a very real call chasing a supplier on Thursday morning.

## A question to consider

If the table fed a shared calendar, which rows could go straight in and which would need a person to confirm them first?
