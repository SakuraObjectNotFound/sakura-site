---
title: "What the last frame leaves out of a long video"
description: "Test occlusion, viewpoint changes and live questions by recording when each answer first becomes possible."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["AI Research", "AI News"]
draft: false
summaryZh: "用遮挡、视角切换和中途提问检验视频理解，记录答案从哪一帧起才成立。"
ai: {"kind": "news", "eventDate": "2026-11-13", "source": "https://arxiv.org/abs/2611.18397v1", "publisher": "arXiv"}
---

Put a key in a blue box, close it and swap the blue and white boxes. Ask before and after the swap. A colour question has the same answer twice. Asking which hand is closest to the key requires position and viewpoint as well.

The keys, balls and other video exercises are my own. Dates identify the 2026 paper versions. Mark the moments of change during filming so another viewer can score the answers.

<span id="case-ai-research-2602-20159"></span>

## 02-23 · Testing whether a video model follows a change over time

VBVR suggests a useful control. When two clips have identical endpoints, which frame would demonstrate that the objects traded places along the way?

**End two clips on the same frame**

Fix the camera with a red ball on the left and a white ball on the right. In one clip swap them and then swap them back. Leave them still throughout a second clip. Pause on the last frame of either clip and the red ball is on the left.

Ask whether the red ball ever reached the right side and request the time of the first swap. Plot the answer on the timeline to see which move went missing.

[A Very Big Video Reasoning Suite · arXiv v1 · 2026-02-23](https://arxiv.org/abs/2602.20159v1)

<span id="case-ai-research-2604-05015"></span>

## 04-06 · How Video-MME-v2 separates levels of video understanding

Video-MME-v2 studies video understanding. Keep separate item scores for one clip to locate errors in recognition or inference.

**Ask three questions about one recording**

Take a clip of someone tidying a desk. Ask what colour the cup is, who moved it to the window, and whether the move came before the notebook closed.

Mark the shortest stretch of footage needed for each answer. When the colour is right and the order is wrong, check whether both actions appeared in the sampled frames before diagnosing a sequencing error.

[Video-MME-v2: Towards the Next Stage in Benchmarks for Comprehensive Video Understanding · arXiv v1 · 2026-04-06](https://arxiv.org/abs/2604.05015v1)

<span id="case-ai-research-2604-24764"></span>

## 04-27 · How World-R1 brings geometry into video training

World-R1 studies spatial constraints in video. Align both the handle and the edge of the table at the end of the circuit to control for camera drift.

**Walk around a mug**

Mark the starting view with the handle facing the camera, then move around the table. Compare the frame just before the handle disappears, the frame where it returns and the final view.

Record the height of the attachment points, the orientation of the opening and the number of handles. If a second handle appears after occlusion, inspect the intervening frames to locate the change.

[World-R1: Reinforcing 3D Constraints for Text-to-Video Generation · arXiv v1 · 2026-04-27](https://arxiv.org/abs/2604.24764v1)

<span id="case-ai-research-2607-14935"></span>

## 07-16 · VideoChat3 and the timing of a question about a clip

VideoChat3 covers long and streaming video. Mark the earliest answerable time for each question so an early guess receives no credit for observation.

**Pause before the reveal**

Film a parcel being opened. Only the box is visible for ten seconds. A book appears at second twelve. Ask what is inside at seconds eight and fifteen.

At eight seconds, expect “I can’t tell yet”. At fifteen seconds, expect “a book”. Save each reply with the last frame supplied. Even a correct guess in the first round lacks visual support.

[VideoChat3: Fully Open Video MLLM for Efficient and Generalist Video Understanding · arXiv v1 · 2026-07-16](https://arxiv.org/abs/2607.14935v1)

<span id="case-ai-research-2611-18397"></span>

## 11-13 · Choosing checkpoints for a long game-agent test

Gamer studies extended play. Hold the map and goal fixed and vary the earlier notice on replay to isolate the influence of memory.

**Replay the fork in the road**

Draw a map with a shortcut over a bridge and a longer detour. The goal is the shortest open route. The player reads a sign and crosses two rooms before reaching the fork. Save before reading. Start twice from this save, once with “Bridge closed” and once with “Bridge open”. In each run save again after the second room and after choosing a route.

Load each of the two saves just outside the second room. The visible map and goal match, but the remembered signs differ. Replay to the fork. If the player remembers “Bridge closed” and still takes the shortcut, check how that fact was used in choosing a route.

[Gamer: A Generalist Vision-Language-Action Foundation Model for Long-Horizon Real-Time Game Agent · arXiv v1 · 2026-11-13](https://arxiv.org/abs/2611.18397v1)

## Reflection

I’m sitting opposite you. The blue box with the key goes to my left and I write “left” on the answer sheet. Add one word to the question and ask about your left or right, and I’ll need to borrow your eraser.

## A question to consider

Someone holds a blue box in one hand and a white box in the other. All we see are the lids. How far back must the camera move to show whether the blue box is in their left or right hand? How does a mirrored recording affect your answer?
