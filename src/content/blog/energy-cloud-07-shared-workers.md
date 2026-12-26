---
title: "Splitting six readings among three workers"
description: "Deal paper readings to two writers and one auditor, then vary the work per reading to test what sharing actually balances."
pubDate: "2026-12-27"
tags: ["Energy cloud", "MQTT", "EMQX"]
featured: false
draft: false
summaryZh: "给两名写入员和一名核对员分纸条，再用长短不同的任务检验共享订阅的分配结果。"
---

Six numbered slips, three people in a row. The first two copy temperatures into a register. The third keeps an original to check the register at closing time. We want six lines in the register, six on file and work for everyone.

Deal two to each person and the auditor has to take four entries on trust. Make three copies of everything and the register gets twelve entries. Same three people. Where should the paper go?

## Put two trays on the desk

Mark the first tray “write”. Seat writers A and B beside it. Mark the second “check” and give it to C. Make one copy of each incoming slip and put one in each tray. A or B takes the writing copy. C takes every checking copy. The purpose decides the tray. Only people sharing a tray can divide its work.

On an MQTT 5.0 broker supporting shared subscriptions, put the tray names into the filters. With EMQX, give all three different client IDs. Here are the subscriptions in order A, B, C.

```text
$share/write/demo/A/temp
$share/write/demo/A/temp
$share/check/demo/A/temp
```

The `$share` prefix declares sharing. The next level names the group. The remaining part is the topic filter. A and B match all the way through. C has a different group name. The sender still publishes to `demo/A/temp` and need never know how many writers turned up.

## Have C lay out the originals

One simulated publisher sends numbers one through six. All subscriptions are granted, everyone stays online and we leave failures and retries out for now. Assume round robin with A first in the writing group.

|Recipient|Slips|Count|
|---|---|---|
|Writer A|1, 3, 5|3|
|Writer B|2, 4, 6|3|
|Auditor C|1, 2, 3, 4, 5, 6|6|

Each group gets six. Sort the writers’ results and compare them with C’s originals. If A copied 1, 3, 3 the total would still be six. Stacking equal numbers leaves a gap at five and a double thickness at three. Check for missing numbers and count each occurrence.

This table illustrates one possible distribution. The EMQX documentation describes `round_robin` as keeping a separate position per publishing client. Split the slips between two publishers and two consecutive items might both go to A. A change of strategy or membership also makes odd and even numbers unreliable seat assignments. The same group name with a different trailing filter needs its own analysis.

A copying mistake can put A, B and C in the writing group with identical filters. C then gets slips three and six on this rotation. C only checks and never writes. The register loses two entries, exactly the two C is holding. Every individual inbox looks active. Put all three group names side by side before staring at any one window.

## Three slips each. Who finishes first?

Add simulated work times. Odd slips carry an extra note and take four seconds each. Even slips take one. Assign all six at the start and let each writer work sequentially. Count the auditor’s time separately. A works for twelve seconds. B puts the pencil down at second three. By slip count the split looks very fair.

Draw twelve cells on each of two lines. Shade all of A’s line and only three cells of B’s. B returns slip two at second one, with three seconds still to go on slip one. If the register requires entries in order, someone must hold number two. Even a plan to speed up copying needs to know how the final register handles order.

Add a chair at the writing tray. Deal the same six slips round three writers in order. One gets 1 and 4, another 2 and 5, the third 3 and 6. Each has one long job and one short one. Starting together, they finish in five seconds on paper. That lovely number depends on this pairing. A single slow printer shared by all three would change the arithmetic again.

For a real comparison, keep publication-to-completion time per slip, unfinished work per writer and the auditor’s missing and repeated numbers. A chart of mean slips per person quietly loses B’s nine idle seconds.

## Sources

- [EMQX · MQTT Shared Subscription](https://docs.emqx.com/en/emqx/latest/get-started/messaging/mqtt-shared-subscription.html)
- [OASIS · MQTT 5.0 section 4.8](https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html)

## Reflections

At first I resented giving C a whole set to himself. Then the threes piled up and only C could show where five belonged. A single group name can make the difference between saving paper and losing the one person who knows the original count.

## A question to consider

C recruits D into `check` to share the work. If C compares just his own slips with the register, which legitimate entries will look like extras? Pick a round-robin order and design a handover sheet.
