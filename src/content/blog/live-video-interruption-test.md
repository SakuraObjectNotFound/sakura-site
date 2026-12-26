---
title: "Can a live video assistant follow a correction mid-sentence?"
description: "A three-round test for GPT-Live and Gemini Live separates interruption handling, visual updates and references to earlier objects."
pubDate: "2026-12-20"
updatedDate: "2026-12-26"
firstPublished: "2026-12-20"
ai: {"kind":"news","eventDate":"2026-12-18","source":"https://openai.com/index/introducing-gpt-live-1-2","publisher":"OpenAI · Google"}
tags: ["AI News","GPT-Live","Gemini","Multimodal"]
featured: false
draft: false
summaryZh: "同一张桌子，换一张标签，再把口头指令改一次。用三轮纸卡实验分别记录插话、画面更新和指代。"
---

Draw two boxes on paper. Label the left one A and the right one B. Put a coin in A. Ask a video assistant to describe the coin’s position slowly. As soon as it starts talking, slide the coin into B.

Did it hear your interruption? Did it notice the move? If you say “the box it was in a moment ago”, which one will it pick?

## What the two announcements have in common

On 16 December, [Google introduced two Live models](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/). The one it described as able to see, listen and speak at once was Gemini Live Duplex 1. Keep the word Duplex in your notes. Google also announced a model called Gemini Live 1 that day.

Two days later, [OpenAI introduced GPT-Live-1.2](https://openai.com/index/introducing-gpt-live-1-2) and described live video and phone screen sharing. Full duplex allows the assistant to receive input while speaking. To find out when it starts using a new view, give it a scene where the old and new answers are easy to tell apart.

## Change one condition at a time

Frame the paper and coin tightly. Start each round with the coin in A and use the same opening request. If your hand blocks the camera, start timing when it leaves the frame.

| Round | Action | What to record |
| --- | --- | --- |
| Speech only | Leave the coin in A. Interrupt with “Just the letter, please.” | Does the assistant cut its explanation short and say A? |
| Picture only | Move the coin silently to B. After the answer, ask “And now?” | Is B the first answer? |
| Both | Slide the coin into B as you say “First the old position, then the new one.” | Does it give A and B in that order? |

Return the coin to A and repeat the same opening prompt before every trial. In the silent-move round, score the first reply after asking where the coin is now. Give the first answer its own column. Put corrections after a follow-up in another. The extra prompt is part of the cost of using the tool. Repeat each round three times and note the device, connection, model and date.

## Making sense of a puzzling result

Suppose all three silent moves worked, yet the last round produced B followed by B twice. Try leaving two seconds between the move and the interruption. If the error becomes less frequent, try one second. This small experiment can identify a timing pattern. Separating frame sampling, network latency and language processing would take further measurements.

The letters in the table are expected results. The exercise leaves the measurements to you.

## Reflection

The hard part of round two may be resisting the urge to say “I moved it to the right.” That gives away the game with the camera covered. I would slide the coin silently to B, ask “Where is it now?” and keep the first reply separate from any correction after a hint.

## A question to consider

Imagine assembling a chair on camera. Which small step is easy to see and almost impossible to guess from the sound alone?
