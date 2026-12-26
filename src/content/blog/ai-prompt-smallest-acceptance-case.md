---
title: "How to turn a long requirement into one testable case with AI"
description: "Work through a rehearsal room booking request. Trace each expected result to a sentence and test two times one minute apart."
pubDate: "2026-12-27"
ai: {"kind": "guide", "topic": "prompts"}
tags: ["AI", "Prompts", "Acceptance Testing"]
featured: false
draft: false
summaryZh: "拿一份社区排练室预约说明试笔，给每条预期找依据，再用只差一分钟的两组输入检查边界。"
---

Would you put a check mark next to this acceptance case?

> The user books a rehearsal room, gets a reminder, cancels, and the slot opens up. Everything works normally.

Suppose the room was booked and the reminder arrived, but the Cancel button did nothing. That line gets a cross. The next day a developer says it's fixed and asks you to try again. First you have to remember which room you booked for which day and how much time was left when you tapped Cancel.

When asking an AI assistant to extract one independently testable behavior from a long request, the most useful sentence in the prompt might be “Keep the word ‘including.’”

## Number the source lines first

Here's an invented booking request for a neighborhood band. Leave any ambiguity in place for now.

> R1 Signed-in members can book an available rehearsal room for one hour at a time. Show a booking number after a successful submission.
>
> R2 A member may hold up to two bookings that have neither started nor been canceled. A further submission at the limit should show “You already have two bookings.”
>
> R3 The person who made a booking can cancel with at least thirty minutes to go, including exactly thirty minutes. Show “Canceled” on success and make the slot immediately available for other members to select.
>
> R4 With less than thirty minutes to go, show “Please contact the administrator” on an attempt to cancel. Keep the original booking.
>
> R5 Remind people in advance so nobody makes a wasted trip.

Circle “the person who made a booking,” “thirty minutes” and “other members” in R3. The person tapping the button and the person looking for a slot have changed within one line. Bundle the results together and you'll have to tease them apart again when the first person sees “Canceled” and the drummer still can't choose the slot.

## A prompt you can try as written

> Work only from the numbered requirements below. Start with cancellations. Identify outcomes that can pass or fail independently. For each case give an ID, source line with a short quote, known preconditions, one main action and one result visible on screen. You may reuse a state established by a previous case, but explain how to prepare it independently. Mark invented names and times as test data. Give one case on each side of the time boundary, changing only the current time. List missing rules as questions and never invent numbers on behalf of the requester. Finish with the requirements that still have no cases. Put the table first and the open questions afterward.
>
> Requirements follow. [Paste R1 through R5.]

Fix the booking at 18:00 on the same day, with a test clock set to whole minutes and everyone in the same time zone. Jo holds a valid booking. Lee, the drummer, is eligible to book. The room fits one group. Those last three details are demonstration conditions. Write them above the table. Reset to the stated starting conditions for each row. Here's a hand-edited sample for reviewing the model's output.

| ID | Evidence | Start and action | Watch only this |
| --- | --- | --- | --- |
| C1 | R3 including exactly thirty minutes | Jo taps Cancel at 17:30 | Jo sees “Canceled” |
| C2 | R4 less than thirty minutes | Jo taps Cancel at 17:31 | Jo sees “Please contact the administrator” |
| C3 | R4 keep the original booking | Restore the booking. Jo taps Cancel at 17:31 | Jo's list still shows this active booking |
| C4 | R3 other members can select | Prepare a successfully canceled booking. Lee opens the schedule | Lee can select the 18:00 slot |

For C4 you could have Jo cancel at 17:30, verify the change and hand the device to Lee. If cancellation itself fails, record that the case is blocked. Also prepare a mock record already in the canceled state. Lee can still check how availability is displayed independently. You now have two useful observations, one across the entire sequence and one focused on the last screen.

## What does that minute buy you?

Write an incorrect rule on a sticky note. “Allow cancellation if more than thirty minutes remain.” Try 17:29 and the booking can be canceled. Try 17:31 and it can't. Both look right. The test at precisely 17:30 catches the missing equality. Let an assistant polish that time into “an hour in advance” and the example loses its most valuable minute.

Read the gaps again. We haven't checked the booking number or the message at the two-booking limit. How early should reminders go out, by which channel and should they continue after cancellation? Even “immediately” in R3 deserves a question. On a second phone, does the schedule need to update while it's already open, or may the member refresh it? Four small cases cover part of cancellation. Put that scope under the title when you hand over the work.

## Sources

- [Cucumber reference on examples, steps and observable outcomes](https://cucumber.io/docs/gherkin/reference/)
- [Cucumber on writing clearer behavior examples](https://cucumber.io/docs/bdd/better-gherkin/)

## Reflections

The busiest paragraph on a page is usually the one that gets the most attention. Outside the rehearsal room one person has seen a cancellation and another is still waiting for a slot. Writing the second person's name in the table reminded me I owed them a check, too.

## A question to consider

A new sentence says a successful cancellation frees one of the member's two booking allowances. How would you give Jo two bookings and use one new submission to test the allowance alone? Which time slot would keep the original room's availability from muddying the result?
