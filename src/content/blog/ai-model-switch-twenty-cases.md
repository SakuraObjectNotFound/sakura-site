---
title: "Seventeen out of twenty. Would you switch models?"
description: "Two scores differ by two points, but six answers changed. Run a small blind comparison for a museum help desk and account for mistakes and review time."
pubDate: "2026-12-27"
ai: {"kind": "handbook"}
tags: ["AI", "Evaluation", "Models"]
featured: false
draft: false
summaryZh: "两份成绩单相差两题，摊开却有六次变化。为博物馆咨询台设计一次小规模盲评，把答错的代价和复核时间也算进去。"
---

A museum help desk is considering a new model to draft replies. Hide the names. A gets fifteen questions right and B gets seventeen. At five points per question, B is ten points ahead.

How many things that A handled perfectly well did B get wrong?

From those scores alone the answer could be zero. It could also be three. This imaginary set of twenty questions falls somewhere in between.

## Staple the papers together

Take four envelopes and label them regular hours, temporary closures, group bookings and accessible routes. Put five questions in each. Museum staff adapt common inquiries, removing personal information from the original correspondence. They deliberately include extra temporary closures to see whether the assistant copies regular hours. It's a good test for finding faults and a poor forecast of tomorrow's mail.

Write the marking instructions first. A visitor asks whether the east gallery is open on Wednesday. The information packet includes the regular timetable and a notice of repairs in that gallery this Wednesday. A correct answer must say the east gallery will be closed without implying the whole museum is shut. Inventing a reopening date also costs the point. Both “visitor” and “guest” are fine in the greeting.

Give both versions the same snapshot of the materials, task instructions, tool permissions and output limit. Log model versions and generation settings. Run each question once per version. Keep the first outputs, randomize which one appears on the left and remove model names. Ask two people to mark independently. Resolve disagreements by locating the source passage. If the sources conflict, mark the case pending instead of making the judges guess. Suppose all twenty can ultimately be scored.

|Topic|Both correct|A only|B only|Both wrong|
|---|---|---|---|---|
|Regular hours|4|0|1|0|
|Temporary closures|2|1|1|1|
|Group bookings|3|0|2|0|
|Accessible routes|4|1|0|0|
|Total|13|2|4|1|

A gets thirteen plus two. B gets thirteen plus four. Fold the papers together and set aside the thirteen both got right and the one both missed. Six cases explain the ten-point difference. Four gains, two losses.

That table also explains the range at the start. B misses only three questions. In the worst case A got all three right. At the other extreme B could keep all fifteen of A’s successes and pick up two more. The same score could lead to opposite release decisions.

## What are the two regressions worth?

Uncover the names. A is the incumbent. On a temporary closure, B lets people into the east gallery during repairs. On another question, B says a platform lift that stops on level one goes to level two. Suppose each of the four corrections saves a staff member two minutes writing a follow-up. That's eight minutes saved. If each new mistake costs ten minutes to contact a visitor, explain and rebook, that's twenty extra minutes. Under these assumptions, the same bag of mail takes twelve minutes longer to handle.

Ten minutes is a made-up number. It leaves out any wasted trip by a visitor. Change the recovery time to three minutes per mistake and you save two minutes overall. The break-even point is four minutes per mistake. The person to follow with a stopwatch today might be the member of staff sorting things out.

If the team agreed in advance that any new route error would trigger human review, B has triggered it. You might keep testing B on group booking drafts and leave route checks with staff. If there's just one staff member, first check whether the routing system will actually deliver the inquiry. “How do I get upstairs with a child in a stroller?” never mentions accessibility.

Cover the two middle cells in the temporary closure row. The two models each get three right. Lift the paper and you can see a gain and a loss canceling each other out. If the weekly report asks only for an accuracy figure, attach the two case IDs. The person in charge of maintenance notices next week can trace each one to the right day.

## Leave a space for question twenty-one

Repeat each of the six changed cases several times. Does a single version alternate between success and failure? Count repeats separately. Running an old question a hundred times adds no new visitors to the test. Investigate the shared failure too, especially whether the packet contained an answer.

After revising the instructions, invite staff to supply fresh questions that played no part in the revisions. Keep the old paper to catch returning faults and record first attempts on the new one. To move from a single output to estimating day-to-day reliability, agree on a sampling method and runs per question. Twenty cases can identify two letters that deserve an explanation in person. They're a thin basis for a museum-wide win rate that holds all year.

## Sources

- [OpenAI, Evaluation best practices, including edge cases and continuous evaluation](https://developers.openai.com/api/docs/guides/evaluation-best-practices)

## Reflections

Five letters from each of four envelopes looks splendidly fair. Then I remember that regular hours might come up a hundred times a day while the platform lift gets a few inquiries a month. Sample in proportion to incoming mail and the person with the stroller could miss the entire exam.

## A question to consider

Staff can judge just ten more questions next week. The manager wants an estimate of time saved on weekend mail and a check on whether the lift error will recur. How would you split the ten places? Which question can each set of results answer?
