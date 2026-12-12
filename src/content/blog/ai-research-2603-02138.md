---
title: "What remains editable in an OmniLottie animation"
description: "OmniLottie represents vector shapes and motion parameters as commands for Lottie animation. Ease of subsequent editing can become part of the acceptance test."
pubDate: 2026-03-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-02", "source": "https://arxiv.org/abs/2603.02138v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
updatedDate: 2026-12-12
draft: false
summaryZh: "OmniLottie 把矢量形状和动画参数表示为一串指令，输出面向 Lottie 动画。评估这种输出时，可以把后期编辑本身列为交付条件。"
---

## Change the colour and keep the beat

Try a handoff with an animated bouncing dot. Recolour it from blue to orange. Then delay the second bounce by four frames. Save each change separately.

Inspect the first bounce frame by frame. If recolouring requires redrawing the path, or delaying one bounce moves both, the next editor will have to untangle those properties.

### Research paper

[OmniLottie: Generating Vector Animations via Parameterized Lottie Tokens · arXiv v1 · 2026-03-02](https://arxiv.org/abs/2603.02138v1)

[This month in AI](/ai/month/2026-03/)

## Reflections

I would extend the pause of one circle while leaving every other layer on its original timeline. Correct playback and independent edits call for two separate checks.

## A question to consider

Which property should be easiest to locate when a client requests a brand colour change?
