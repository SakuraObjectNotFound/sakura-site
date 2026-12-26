---
title: "When does the ferry sail? Checking an AI answer against a notice"
description: "A ferry finishes early. Check a plausible reply one claim at a time and separate an outright contradiction from a gap in the record."
pubDate: "2026-12-27"
ai: {"kind": "glossary"}
tags: ["AI", "Hallucination", "Evidence"]
featured: false
draft: false
summaryZh: "渡船提前收班，公告少写了一件事。把一段看似有据的答复逐项核对，区分相符、相反和查无下文。"
---

“Last boat at half past four. You'll make it. The bike can go too.”

Imagine a message from home with a photograph of the ferry notice attached. You have a bicycle to wheel across the river. It's 3.50 and the walk to the landing takes half an hour. Do you set off?

Enlarge the photograph first. The following notice, its date and the ferry itself were invented for this exercise.

> Reed Bay Ferry, 12 April. During repairs to the west pontoon, today's last sailing from east to west will leave early at 16.30. Ticket sales close at 16.15. The west to east service runs as usual. For the carriage of bicycles see the notice at the ticket booth.

The message at the top is a simulated reply of the sort we might ask a language model to write. Three short sentences. The photo really does name the ferry and it really does say half past four. Which piece of advice is worth a phone call first?

## One photograph has a limited reach

Fold a sheet of paper into three columns. In the first, write what you're about to act on. In the second, copy the few words in the notice that cover that claim. Leave the third blank for now. Remember to write down your direction of travel. For the moment we live on the east bank and have yet to buy a ticket.

| What we're counting on | Words we can find | Result |
| --- | --- | --- |
| Today's last east to west boat leaves at 4.30 | Last sailing from east to west will leave early at 16.30 | Supported |
| I can buy a ticket here when I arrive at 4.20 | Ticket sales close at 16.15 | Contradicted |
| I may take the bike across today | See the notice at the ticket booth | Missing from this notice |

I supplied the assumption in the second row to unpack “you'll make it.” It would be unfair to say the writer made an explicit promise about the ticket office. Writing the assumption down lets us see why the original advice falls short. Add half an hour to 3.50 and you reach the landing at 4.20. Ten minutes to spare before sailing. Five minutes late for a ticket. Both subtractions are correct. Acting on the first one lands us in trouble.

Hold off on putting a cross in row three. Perhaps the booth allows five bicycles on each sailing. Perhaps none can go today. The attendant knows. The photo doesn't tell us. If we find the booth photograph tomorrow and it confirms that bicycles were allowed, the answer happened to be right. It was still short of a piece of evidence when it was handed in.

## How a plausible sentence travels

When a language model writes an answer it assigns different probabilities to possible continuations of the text so far, one piece at a time. Boats, passengers and vehicles turn up together in transport writing. It takes one skill to complete a familiar turn of phrase and another to track down today's notice on the booth. Our example demonstrates how to check a reply. We cannot infer which pages a particular model saw in training from the reply alone.

People use “hallucination” for plausible inventions that conflict with the facts or stray from the material supplied. Before marking a paper I'd like to agree on the question. Are we checking how faithfully it reports the documents in hand, or whether the event happened in the world? In a task limited to the attached notice, the bicycle claim has already gone too far. To investigate the actual bicycle policy that day we still lack the evidence for a verdict.

There are two directions to check a citation. Open the photograph and see which claims it can support. Then take each claim the passenger needs to rely on and look for a source. Three reprints of the sailing time leave exactly the same hole in the bicycle row. A single tick or cross for the entire answer won't tell anyone which sign to go back and photograph tomorrow.

## Spare the passenger the arithmetic

Try sending the family a shorter message.

> Last boat east to west at 4.30. Ticket sales stop at 4.15. If you leave now you'll arrive at 4.20, five minutes late to buy one there. The bicycle rules are posted at the booth, outside the photograph.

Change one condition. The traveller reaches into a pocket and produces a prepaid ticket valid today. Our five minutes are still perfectly accurate. They no longer rule out the trip. Can we say “off you go”? We still need the boarding deadline, time for the queue and an answer about the bicycle. When calling, mention the ticket and ask where a passenger with a bicycle should wait and how late they can arrive. Ask “is there another boat?” and a cheerful yes takes us right back to the start.

## Sources

- [Min and colleagues on checking atomic facts with FActScore](https://aclanthology.org/2023.emnlp-main.741/)
- [Gao and colleagues on answer and citation quality in ALCE](https://aclanthology.org/2023.emnlp-main.398/)

## Reflections

“You'll make it” sounds so much kinder to me than “16.30.” Anyone can read out a time. Taking the trouble to count the walk from home to the landing sounds like family. Now I have a second worry. If I cut everything uncertain out of a reply, I might leave someone with exactly the line of the timetable they have already read.

## A question to consider

A passenger brings a photo of the booth saying “five bicycles per sailing.” You can see the day and month but the year is out of frame. The back of an old ticket says boarding closes ten minutes before departure. Our prepaid passenger would arrive at 4.20. What can you now say more precisely? How would you change the first question you put to the ferry office?
