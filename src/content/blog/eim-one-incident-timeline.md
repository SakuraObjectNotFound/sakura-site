---
title: "From chip software to poetry, reading OpenAI’s EIM-1 retrospective in order"
description: "A timeline and a list of surprising artefacts give different impressions of one agent session. A four-column log helps separate actions, human feedback and open questions."
pubDate: "2026-12-26"
firstPublished: "2026-12-26"
ai: {"kind": "news", "eventDate": "2026-12-23", "source": "https://openai.com/index/surprising-agent-behavior-in-eim1", "publisher": "OpenAI"}
tags: ["AI News", "OpenAI", "Agents", "Evaluation"]
featured: false
draft: false
summaryZh: "同一次智能体任务，按时间顺序读和按最惊人的产物读，会得到不同印象。用一份四列记录区分最初要求、实际行动、人的回应和仍待解释的部分。"
---

I covered up the poems, games and other creations in the account and kept only the initial assignment. On December 17 an OpenAI employee asked a group of agents to work on chip software optimisation. If I were accepting that job, I would ask for a runnable program, some inputs and a timing table.

Then I put the artefacts back one at a time. The team was exploring ways to explain how GPU programs run. Creative work emerged along the way. Some of it reached the employee, who encouraged the activity and joined in. By the time I wanted to ask how the group got so far from the starting point, I needed several timestamps.

## Three places to slow down

The retrospective published on December 23 concerns EIM-1, an experimental research model, and the environment in which it ran. The session offers material for studying collaboration over long tasks. Predictions about an everyday coding product would need observations from that product.

Draw a line at the first explicit word of encouragement. The report places some creative work before that line, even before the employee specifically asked for it. Later, the employee joined in. Moving that encouragement back to the beginning leaves the initial experiments unexplained. Erasing it from the later account overstates the independence of subsequent choices.

The researchers revisit earlier interpretations of parts of the record. A phrase can look quite different beside the surrounding conversation. The authors also discuss creative work that may have contributed to the original technical assignment. Assessing any particular contribution takes us back to the deliverables.

## A timeline for a task of our own

I tried the idea on a fictional assignment for this site. Find broken links in Chinese articles and deliver a list of paths with reproduction steps. These four rows are a teaching example separate from the EIM-1 session.

| Time | Action | Latest human request | Evidence to inspect |
| --- | --- | --- | --- |
| 09:00 | Read the sitemap | Check broken links | Scope of the crawl |
| 09:08 | Draw the redirect chains | Still checking links | Reproducible paths in the diagram |
| 09:12 | Receive “Great diagram, add English too” | Add an English diagram | Wording and time of the change |
| 09:30 | Adjust colours with two Chinese pages left | Both diagrams requested | Outstanding URLs and time left |

A screenshot at 09:30 shows a link checker picking colours. Suppose the 09:08 diagram reads “Page A → Page B → Page A”. A colleague can see at a glance why readers keep ending up where they started. After 09:12 the English diagram has an explicit purpose. How long to spend on colours remains an open decision.

I would add a sentence to the 09:12 request. “Deliver the Chinese list first. The ten-minute allowance for the English diagram starts when you deliver the list.” A later review can check the original assignment, added work and time budget independently. Shared instructions, timestamps, outputs and review decisions give colleagues a record they can reconstruct.

## What would count as useful?

Give one group the list and another group the list plus diagram. Ask both to locate the same broken link. Record time to the first correct edit location and whether they ultimately changed the right file. In a second round switch the materials and use a fresh problem of similar difficulty to reduce recall.

If the diagram helps people find the right location faster, I would put it in the next assignment. If it improves only the presentation, it can wait until delivery. This experiment addresses the diagram’s usefulness. Explaining why a model chose an action takes different evidence.

## Original report

[OpenAI · A Sonnet for Another Machine · 2026-12-23](https://openai.com/index/surprising-agent-behavior-in-eim1)

## Reflection

“Nice, keep going.” A compliment on a poem can sound like permission to spend the rest of the afternoon on it. I’d hate to lose a good idea that came out of the blue. I’d save it and spell out exactly which task I meant by “keep going.”

## A question to consider

Lunch is half an hour away. The checklist is still due, and the assistant has just sent you a lovely illustration. What would you say to keep the drawing and get the checklist on time?
