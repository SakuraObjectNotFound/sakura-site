---
title: "Write a first prompt that turns an email into an action list"
description: "Use a three-sentence email to practise specifying the task, the source and the shape of the answer. Any text chat assistant is enough for the exercise."
pubDate: 2026-01-15
firstPublished: 2026-12-12
ai: {"kind": "guide", "topic": "prompts"}
tags: ["AI Guide", "Prompting"]
featured: false
draft: false
summaryZh: "用一封三句话的邮件练习交代任务、材料和输出格式。任何能进行文字对话的助手都可以完成这次练习。"
---

Archive date 2026-01-15. First published here on 2026-12-12.

## Prepare the exercise

Use this fictional email: “Lin must check the poster dimensions by Tuesday. The printer has yet to confirm Friday delivery. We will decide who signs the budget at the next meeting.” Underline the one firm action and the two open issues before opening a chat. Friday is a proposed delivery date, which makes it a useful test case.

## Try it

> Turn the email below into an action table. For each row give the task, owner, date, status and supporting words. Mark unspecified fields “unconfirmed”. Example: “Mei will send the drawing on Wednesday” gives “send drawing | Mei | Wednesday | agreed | Mei will send the drawing on Wednesday”. Email: [paste the practice email].

## Check the result

The table should contain one firm commitment: Lin checks the dimensions by Tuesday. Friday may appear on the printer row with an unconfirmed status. The budget approver remains unknown. Change “has yet to confirm” to “has confirmed in writing” and rerun. Only the delivery status should change.

## Sources

- [Brown et al. · Language Models are Few-Shot Learners · 2020-05-28](https://arxiv.org/abs/2005.14165)
- [More guides on this topic](/ai/guides/#prompts)

## Reflections

One example with supporting words makes the result inspectable. A colleague can trace any disputed row back to the email.

## A question to consider

Which missing field would you leave for a person to fill in?
