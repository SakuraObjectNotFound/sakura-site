---
title: "Why a colder sampling temperature can still give you three kinds of weather"
description: "Draw the next piece of text from seven paper tickets. Work out what changes when you cool the distribution, trim the shortlist or always pick the leader."
pubDate: "2026-12-27"
ai: {"kind": "glossary"}
tags: ["AI", "Sampling", "Temperature"]
featured: false
draft: false
summaryZh: "用七张纸签模拟语言模型选下一个片段，算出温度、候选范围和直接取第一名各自改变了什么。"
---

Tear seven equal slips of paper. Write “rain” on four, “snow” on two and “fog” on the last. Fold them into a hat. Ask one person to read “I opened the window. The mountains were wrapped in …” and another to draw a slip.

If we draw fog, we'll continue the story in fog. Rain counts too. We can ask an editor about mountains wrapped in rain later. No polishing yet. Unfold the slip, put it back, shake the hat and read the same opening again.

This hat is a lesson in sampling. Three pieces of text make up our imaginary vocabulary. I chose how many tickets each one got. Someone else will have to look outside to tell us the actual weather.

## Seven draws ought to give us fog once, surely?

Give every slip an equal chance of being drawn. The chance of fog on the first draw is one in seven. And on the second? We've replaced the ticket, so it's one in seven again. For the chance of seven consecutive draws without fog, multiply six sevenths by itself seven times. That comes to about 34 percent. If three people at a table play a round each, it wouldn't be surprising to see someone finish without a single fog ticket.

When a language model continues a passage, it scores candidates in its vocabulary. One way to choose the next piece is to convert those scores into probabilities adding up to one and draw according to the probabilities. That's sampling. We keep reading the opening aloud to study the first step. In a real story, once we draw fog we have to continue from “the mountains were wrapped in fog.” The contents of the next hat are still unknown.

## Half the temperature, how many tickets?

The raw scores, often called logits, can be fractional or negative. A common recipe for turning them into shares starts by dividing each score by a positive temperature. Take the natural exponential of each result, then divide each exponential by the sum of them all. Those last two operations together are called softmax.

Let's design the scores backwards to keep the arithmetic short. Let the three scores be the natural logarithms of four, two and one respectively. Here the logarithm and exponential undo one another. At a temperature of one, the exponentials give us four, two and one. Our original seven tickets are ready to use.

Lower the temperature to 0.5. Dividing a score by 0.5 doubles it. Doubling before taking the exponential amounts to squaring the previous exponential. Four becomes sixteen, two becomes four and one stays one. We'll need fourteen more slips of paper.

| Condition | Rain | Snow | Fog |
| --- | --- | --- | --- |
| Temperature 1 | 4/7 | 2/7 | 1/7 |
| Temperature 0.5 | 16/21 | 4/21 | 1/21 |
| Always pick the highest score | 1 | 0 | 0 |

The colder hat still contains fog. Picking the highest score every time is called greedy selection. Here it always picks rain. Some products handle zero temperature as a special case resembling that choice. Other programs require a strictly positive sampling temperature. Dividing by zero in our formula won't get you the third row.

Here's another check. Compare the odds of rain to snow. They go from two to one to four to one. As long as the scores are distinct, dividing by the same positive temperature preserves the ranking. What changes is the size of the lead. If the original scores were tied, this arithmetic won't break the tie.

## Who took the fog out?

Another hand can reach into the hat. Suppose the rule is “keep only the top two,” often written as top-k set to two. Leave the temperature at one and remove the fog ticket. Four of the six remaining slips say rain and two say snow. Turn the temperature as high as you like. As long as the top two and the selection rule stay the same, fog won't come back.

We could also choose by cumulative probability. Order the candidates from most to least likely and stop when we reach eighty percent, often called top-p of 0.8. In the original hat rain gets only four sevenths. Snow brings us to six sevenths, enough to stop. In the colder row sixteen over twenty-one is just short, so we still need snow. Change the threshold to seventy percent and the two hats keep different words. We've applied temperature before filtering here. Check the actual order of operations, handling of ties and minimum number retained in a real program.

When comparing two runs, record even an extra newline in the opening, the model, whether sampling was enabled, the temperature and the filters. Keep everything else fixed and vary one thing. Record the first piece on each run, then read the whole passage. The first record lets us check our ticket arithmetic. The second goes to a reader to judge the writing. If we're trying to choose tomorrow's hiking weather, the first thing to retire is probably the hat.

## Sources

- [Hugging Face Transformers on temperature and candidate filters](https://huggingface.co/docs/transformers/en/internal/generation_utils)
- [Holtzman and colleagues on nucleus sampling](https://arxiv.org/abs/1904.09751)

## Reflections

“That sentence took me by surprise” is often a compliment. Looking at the fog ticket, I find myself wondering whether the surprise was the word itself or the writer going on to tell us that somewhere in the fog someone had put a wet shoe on the windowsill. The second surprise takes a few more lines to discover.

## A question to consider

Someone hands you a record of twenty-one draws. Sixteen rain, five snow, no fog. They insist the system secretly removed the fog ticket. Account for the record using both the intact cold hat and a hat with fog removed. If you could inspect one piece of information just before a draw, what would you ask to see?
