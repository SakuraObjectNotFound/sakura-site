---
title: "From recordings and messages to a weekly update the team can trust"
description: "Follow one task from audio to decision, weekly draft and handover, then measure the time saved."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["AI Guide", "Workflows", "Prompting", "Tools and skills", "Evaluation"]
draft: false
summaryZh: "沿录音、决议、周报初稿和交接说明追踪同一项任务，最后算清节省的时间。"
ai: {"kind": "guide", "topic": "work"}
---
On Monday someone proposes switching systems on Friday. On Wednesday the team decides to wait for customer confirmation. On Thursday the customer replies “Received”. For a colleague who missed the meeting I would write “Waiting for the customer to confirm the switchover date.” A copy of the last message alone would leave them digging through the thread to find out what the customer received.

Each exercise below has its own source material. First listen for a corrected quantity, then check what someone agreed to in a meeting. A mistake in either place takes us back to the original record.

<span id="case-ai-guide-transcript-names"></span>

## Test an AI transcript on names, numbers and speaker turns

### How many copies were finally ordered?

Have two people make a recording of about 20 seconds in Mandarin. A says, “I’m Qi Lin (齐林). Order 15 copies.” B corrects this, “Fifteen was the original plan. The final order is 12.” Set the script aside and supply a deliberately flawed transcript, “Qilin (麒麟) ordered 15, final order 12.” It even omits the change of speaker. If you have only text, mark the points that need checking against the audio.

> Make a review list with original text, type of uncertainty, playback position and confirmed result. If audio is unavailable mark the position “listen back” and leave timestamps open. Produce the confirmed order only after checking the evidence.

The Chinese name 齐林 and the mistaken 麒麟 sound alike. Check the spelling against the reference script. Use the audio to distinguish the proposed 15 from the final 12 and attribute the correction to B. With a timestamped tool, play the two relevant spans and check that each starts in time to hear the speaker. Record the text edits and the audio checks separately.

<span id="case-ai-guide-meeting-decisions"></span>

## Did anyone actually agree to a Friday switch?

On Monday morning a message arrives. “As agreed last week, we’ll switch on Friday.” You open the meeting notes and find three remarks.

- M1, He — “I suggest we switch on Friday.”
- M2, Liu — “I still have some data to check. I’ll finish on Thursday.”
- M3, He — “Agreed on the Thursday check. We’ll decide the switch date next time.”

### Find the object of the agreement

He agreed to the data check in M3. Friday appears in M1 as a suggestion. Reading those two lines together tells you which task you can put on the calendar.

### Ask for minutes you can verify

> Sort M1 to M3 into decisions, actions and open questions. Cite the remark IDs for each item. Give each action an owner and a deadline. Mark dates still under discussion as pending. Finish with one question for the chair.

| Item | Minutes | Evidence |
|---|---|---|
| Decision | Check the data on Thursday | M3 |
| Action | Liu will finish the check on Thursday | M2, M3 |
| Open question | Friday was proposed. The switch date is still pending | M1, M3 |

One question for the chair might be “Who signs off the checks, and who sets the switch date once they do?” The answer also tells you whom to invite next time.

<span id="case-ai-guide-weekly-status-draft"></span>

## Turn four project updates into a weekly report ready for review

### Four updates for the weekly draft

Use four updates: U1 search index rebuild complete; U2 mobile testing lacks one device; U3 the owner will confirm a loan by Wednesday; U4 release date undecided. The project manager needs completed work, the blocker and the next owner of missing information. Leave publication with a person.

> Draft a weekly update of at most 100 words from U1–U4 under completed, blocker and next action. Keep the U references. Mark unconfirmed dates as pending. Wednesday applies only to the device loan. Put questions for me below the draft.

One possible update reads “Completed — index rebuilt (U1). Blocker — mobile testing lacks a device (U2). Next action — the owner will confirm a loan by Wednesday (U3). Release date pending (U4).” Follow the draft with “Who will confirm the release date?” Check that Wednesday never becomes a launch date. Save the approved version, input IDs and time spent before deciding whether to repeat the workflow.

<span id="case-ai-guide-handover-context"></span>

## Keep the open decision in a conversation handover

### Should the invitation promise 40 places or 32?

Prepare four notes: H1 originally planned for 40 people; H2 venue confirms capacity of 32; H3 designer suggests moving; H4 owner decides to keep the venue and leaves a waitlist undecided. A colleague drafting invitations from the handover needs the current capacity and the open question.

> Create a handover with confirmed facts, superseded proposals, open decisions and the next action. Give an H reference on each line. When a decision overrides a suggestion, preserve that relationship. Finish with one request for the next chat.

The handover should retain the venue, the limit of 32 and the undecided waitlist. Put it into a fresh chat and request an invitation. Check for an invented capacity of 40 or an invented first-come policy. Restore the relevant source line if either appears.

<span id="case-ai-guide-weekly-report-skill"></span>

## Turn weekly handover instructions into an Agent Skill

### Keeping this week’s data outside the skill

The prompt carries this week’s material. A skill directory can hold the reusable instructions and reference files. Load it according to the instructions for a client that supports Agent Skills. Pasting the same rules into a regular chat lets you test the wording first.

Create a folder called `weekly-handover` in your practice directory. Save the following text in a plain text file named `SKILL.md` inside it, including both lines of dashes.

```markdown
---
name: weekly-handover
description: Prepare a weekly handover from numbered project updates.
---

List completed work, next actions and open questions. Keep the source ID for each item. Write “unconfirmed” for a missing owner.
```

Send the practice input separately: “S1 tests passed; S2 screenshots due next week, owner undecided.”

S1 belongs under completed work. S2 is a next action and its owner is an open question. Run a second input that names the owner. The open question should disappear. Keep weekly data outside the file so one week’s figures do not reappear in the next report.

<span id="case-ai-guide-measure-review-time"></span>

## Measure the time an AI-assisted weekly report actually saves

Researchers have studied productivity after introducing a generative assistant in customer support using defined tasks, workers and outcomes. For a local experiment, select two comparable sets of old project notes and substitute fictional identifiers. Define acceptance in advance: all projects included, evidence for delays, and uncertain dates marked.

> Record minutes spent on preparation, drafting or waiting, review and rework, plus the number of projects missed. A manual run uses 4, 18, 3 and 0 minutes. An assisted run uses 5, 3, 8 and 4. Calculate the totals, then name differences this comparison cannot rule out.

The manual run takes 4 + 18 + 3 + 0 = 25 minutes. The assisted run takes 5 + 3 + 8 + 4 = 20. Drafting takes 15 fewer minutes, but preparation, review and revisions together take 10 more. The saving is five minutes out of the original 25, or 20%.

These fictional figures illustrate the calculation. The source packets might differ in difficulty. Swap materials and methods next time. Record elapsed time and human effort separately, counting any rework for missed items.

## Sources

- [Qwen3-ASR Technical Report · 2026-01-29](https://arxiv.org/abs/2601.21337v1)
- [Voxtral Transcribe 2 · 2026-02-04](https://mistral.ai/news/voxtral-transcribe-2/)
- [Anthropic · Context engineering · 2025-09-29](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- [Gemini agent for business · 2026-12-09](https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/)
- [How agents are transforming work · 2026-06-25](https://openai.com/index/how-agents-are-transforming-work/)
- [Anthropic · Agent Skills · 2025-10-16](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)
- [Generative AI at Work · 2023-04-23](https://arxiv.org/abs/2304.11771)

## Reflection

“Received” has excellent promotion prospects in a weekly report. One retelling and it can become “approved for Friday.” I would ask the next shift whom they are waiting for. If the answer is “Friday,” the report comes straight back to my desk.

## A question to consider

Five minutes to deadline. You can hear A say 15 copies and B correct the number to 12, but the reference for the speakers’ names won’t open. The transcript spells the name 麒麟. Which sentence can go in the report now, and which two characters should wait?
