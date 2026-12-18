---
title: "What remains editable in an OmniLottie animation"
description: "“A little to the left” arrives after delivery. See what remains editable when OmniLottie describes shapes and motion as instructions."
pubDate: 2026-03-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-02", "source": "https://arxiv.org/abs/2603.02138v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
updatedDate: "2026-12-18"
draft: false
summaryZh: "动画交稿后收到一句「再往左一点」。看看 OmniLottie 把形状和动作写成指令后，还有哪些地方能改。"
---

OmniLottie deals with vector animation. A designer taking over the asset needs to change colour and timing independently. Playback tests neither operation.

## Worked example · Change the colour and keep the beat

Try a handoff with an animated bouncing dot. Recolour it from blue to orange. Then delay the second bounce by four frames. Save each change separately.

Inspect the first bounce frame by frame. If recolouring requires redrawing the path, or delaying one bounce moves both, the next editor will have to untangle those properties.

### Research reference

[OmniLottie: Generating Vector Animations via Parameterized Lottie Tokens · arXiv v1 · 2026-03-02](https://arxiv.org/abs/2603.02138v1)

[This month in AI](/ai/month/2026-03/)

## Reflections

I would extend the pause of one circle while leaving every other layer on its original timeline. Correct playback and independent edits call for two separate checks.

## A question to consider

Which property should be easiest to locate when a client requests a brand colour change?
