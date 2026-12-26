---
title: "How to tell whether a prompt revision helped"
description: "Build boundary cases and a held-out set around a delivery email."
pubDate: "2026-12-22"
updatedDate: "2026-12-27"
firstPublished: "2026-12-22"
tags: ["AI Guide", "Prompting", "Evaluation"]
draft: false
summaryZh: "从一封交货邮件出发，做一组有边界、有保留样本的验收题。"
ai: {"kind": "guide", "topic": "prompts"}
---

You have one email, a task list and a calendar. Friday made it onto the list. Would you block out Friday for the printer?

<span id="case-ai-guide-prompt-brief"></span>

## Turn a follow-up email into an action list

A prompt tells the assistant what you want it to do. Try this first draft on paper. “Turn the email into a task list.” Which columns would you draw for the first email?

> Please have Lin check the poster dimensions before Tuesday. We’re waiting for the printer to confirm whether delivery on Friday is possible. We’ll decide who signs the budget at the next meeting.

### Ask for evidence in every row

Suppose the row reads “Delivery, printer, Friday.” Can the person taking over tomorrow tell whether to chase a reply or wait for a parcel? In the second draft, add a status and a quote. You can fill in the table yourself. To try an assistant too, start a fresh conversation for each draft with the same email.

> Use one row per task. Include the task, owner, date, status and the words that justify the status. Mark an explicit agreement as confirmed and a request to do work as assigned. Keep proposed dates in the date column and mark their status as pending. Write “undecided” wherever the email leaves a detail open.

### Check the table

| Task | Owner | Date | Status | Evidence |
|---|---|---|---|---|
| Check dimensions | Lin | Before Tuesday | Assigned | have Lin check |
| Deliver posters | Printer | Friday | Pending | waiting for the printer to confirm |
| Sign budget | Undecided | Undecided | Pending | decide who signs the budget at the next meeting |

The next meeting is when the team will choose a signer. The email leaves the signing date open.

### Change a single sentence

The second email changes one sentence. “The printer has confirmed Friday delivery in writing.” Cover the last two columns and fill them in again. The delivery date stays Friday. Change the status to “confirmed” and quote “confirmed Friday delivery in writing.” Leave the poster and budget rows alone.

Compare both emails to see whether the extra columns help. Keep a cancellation email aside while you revise the prompt. When you think you’re done, try that email and check the calendar.

<span id="case-ai-guide-examples-edge-cases"></span>

## Teach a prompt the boundary between a fault and a feature request

### Two export tickets with different diagnoses

Define three labels: fault, feature request and insufficient information. “Export worked yesterday and fails today” is a fault. “Please add PDF export” is a feature request. Both mention export. The distinction is whether a capability expected to work has failed. Set aside your check cases until the prompt is ready.

> Choose one label for each new ticket and quote the words that determine it. Use “insufficient information” when the evidence is incomplete. Examples: export worked yesterday and fails today → fault; please add PDF support → feature request. Classify: (1) How do I export? (2) This account could save last night and reports an error today.

Under these three labels, the first ticket supplies too little evidence for a fault or a new feature. The second describes a change from working to failing. If the real service desk has a how-to category, assign the first ticket there and update both the examples and the answer key.

<span id="case-ai-guide-acceptance-set"></span>

## Build a five-case acceptance set for a prompt you use every week

### Who owns the task in each of five handovers?

Start with “List each task and its owner.” Try all five notes, then use the revised prompt below the list. Keep the two sets of answers side by side on paper. If you use an assistant, give it one note at a time.

- A　Mei will proofread.
- B　Owner undecided.
- C　Zhao takes over from Mei.
- D　Chen suggests Zhao, pending approval.
- E　One colleague, Lin, will draw the diagrams and another, Wu, will proofread.

> Extract the task, current owner, status and supporting words for each note. Treat a suggestion as a proposal until approved. Keep separate rows for distinct tasks.

Keep the answer key to yourself. A is Mei, B is undecided, C is now Zhao and the proposal to appoint Zhao in D is still pending. E needs two rows, diagrams for Lin and proofreading for Wu.

Compare the columns one case at a time. If D improves while E collapses from two rows to one, something that used to work has broken. That’s a regression. Add the next failure to your tests and keep a few fresh cases for the next review.

## Sources

- [Brown et al. · Language Models are Few-Shot Learners · 2020-05-28](https://arxiv.org/abs/2005.14165)
- [Brown et al. · Few-shot learning · 2020-05-28](https://arxiv.org/abs/2005.14165)
- [Anthropic · Agent evaluations · 2026-01-09](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

## Reflection

The printer hasn’t replied yet, so I’d keep “hoping for Friday” off Friday’s calendar. I’d save that email alongside the one confirming delivery in writing. Next time I trim a line from the prompt, I’ll check whether both messages suddenly end up on the calendar.

## A question to consider

An email opens with “Delivery on Friday” and ends with “We can’t make Friday. We’ll try for Monday.” What date and status would you put on the task list? Which words would you quote as evidence?
