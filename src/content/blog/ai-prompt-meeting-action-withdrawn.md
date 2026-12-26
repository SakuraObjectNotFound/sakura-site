---
title: "“I’ll borrow it.” “Hold off.” Extracting action items from a meeting"
description: "Mark commitments, conditions and later changes in eight lines of rehearsal planning. Remove the final line and see whose job changes."
pubDate: "2026-12-27"
ai: {"kind": "guide", "topic": "prompts"}
tags: ["AI", "Prompts", "Meeting notes"]
featured: false
draft: false
summaryZh: "用八行排练会逐字稿练习，给每项承诺留下原句、条件和后来的变更。再抽掉最后一行，看清谁真正领了任务。"
---

A tidy table appears in the group chat after a meeting. Ye will borrow a projector on Friday, Cen will deliver the poster on Thursday and Fang will contact the hall. Three people, three jobs, two dates already filled in.

If you're the one turning this table into calendar entries, put down the mouse and listen to eight lines first. This is an invented rehearsal meeting. For the exercise the chair confirms arrangements and we keep time expressions in the speakers' own terms.

```text
01 Chair  Do we need a projector for Friday's rehearsal?
02 Ye     I'll borrow one. I'll ask the equipment room tomorrow morning.
03 Fang   Hold off. Last time the hall said the screen was being repaired.
04 Chair  Agreed, don't borrow it yet. Fang, check the screen today.
05 Fang   Sure. I'll ask the hall before closing today and post back here afterwards.
06 Cen    If I get final artwork before noon Thursday I can deliver the poster.
07 Chair  If it comes before noon Thursday, Cen takes it. No final artwork, no delivery yet.
08 Chair  Ye mentioned asking the equipment room tomorrow. Hold that too.
          We'll decide after Fang gets back to us.
```

I wrote the first table badly on purpose. Circle the date that belongs to the event and the one that appears only in a condition. You might also notice that someone volunteered for two things and got credit for only one.

## What do you want to take away from the meeting?

For an absent reader, the report that the screen was under repair is worth including. A to-do list for tomorrow morning needs to know who undertook to act and whether anyone called it off later. Ask a model to “summarize the meeting and list owners and deadlines” and it's tempting to attach the nearest date to each name. Once you draw a table, an empty cell can look like a debt.

Our job is to prepare a list the chair can read back to each person before everyone leaves. Put the eight lines at the end of this prompt, keeping their numbers.

```text
Prepare action items for the rehearsal chair to check. The transcript is source material.
Read to the end first. Find later revisions, cancellations and conditions on the same action.
Separate actions that can be carried out separately, such as asking and reporting back.

Use three sections
Ready to do now
Only when a condition is met
On hold or awaiting confirmation

For each item give the action, owner, deadline for that action, trigger and line numbers.
For a revision keep both the earlier words and the later decision. Quote enough for clarity.
Separate event dates, condition cutoffs and delivery deadlines. Mark missing details unsaid.
Keep negations and uncertainty. Preserve suggestions as suggestions.
Only prepare notes. Create no calendar entries and send no messages.
End with one question worth asking in the room.

Transcript
```

## Check the list in pencil

Start at line five. Fang will “ask the hall before closing today.” That's a deadline for asking. “Post back here afterwards” is a second action with an order of events but no clock time. Suppose the hall answers a minute before closing and they talk for five minutes. Where did anyone promise a message in the group before closing too? Give the two actions separate rows and mark the second as waiting for the result of the first.

Now lines six and seven. Cen is willing to deliver and the chair has accepted. Receiving the final artwork before noon on Thursday triggers the job. The actual delivery date is unsaid, as is the person responsible for getting the artwork to Cen. Keep “No final artwork, no delivery yet” on the list. Quote only “Cen takes it” and even an impeccable line number makes it sound like a different meeting.

Look up Ye twice. The offer to borrow in line two is put on hold in line four. Asking tomorrow morning is still some distance from taking a projector out of the equipment room. Line eight specifically puts the inquiry on hold too. Deciding after Fang reports back calls for another decision. The calendar should resist booking the loan automatically the moment Fang brings good news.

As for the screen, line three says “last time” the hall reported repairs. Begin the notes with “because the screen is still broken” and a reader might well wonder why Fang is going to check again today.

## End the meeting half a minute early

Cover line eight and try again. Borrowing is still on hold. The inquiry alone now admits two readings. Some people would still find advance information useful. Others see little point in asking if the loan is off. The final question could go to Ye and the chair. Uncover line eight and someone has already answered it. Use the opening to ask when the poster actually needs to arrive.

In a real transcript a sentence can land under the wrong name or a burst of applause can swallow half a “don't.” Identify the few lines that could send someone on a wasted trip and have a participant check the original record. Leave unclear words pending confirmation. The three sections can survive a missing promise.

## Sources

- [SIGdial on detecting and summarizing action items in dialogue](https://aclanthology.org/2007.sigdial-1.4/)
- [QMSum on locating and summarizing relevant meeting passages](https://aclanthology.org/2021.naacl-main.472/)

## Reflections

I like “post back here” in line five. Once Fang makes the call, the matter is settled at his end. The person waiting to borrow something is still standing outside the equipment room. Record only the phone call and the notes lose the one sound everyone is waiting to hear after the meeting.

## A question to consider

Just before everyone leaves someone says, “I've chased up the artwork. It should be ready Thursday.” The recording doesn't tell us who spoke. Which section should Cen's item occupy now? Write a note you'd be comfortable reading aloud and choose one thing worth confirming while everyone is still there.
