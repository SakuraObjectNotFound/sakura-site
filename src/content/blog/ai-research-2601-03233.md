---
title: "How LTX-2 keeps sound in time with a picture"
description: "LTX-2 uses separate sound and picture streams that exchange information about timing. For video quality control, identifying a knock and placing it at the instant a hand meets the door are two distinct checks."
pubDate: 2026-01-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-06", "source": "https://arxiv.org/abs/2601.03233v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
updatedDate: 2026-12-12
draft: false
summaryZh: "LTX-2 分别处理声音和画面，让两个分支交换时间信息。做字幕或视频质检时，值得把“声音像敲门”和“正好敲在这一帧”分开评。"
---

## What do three frames sound like?

Take a test clip recorded at 25 frames per second. A knuckle touches the door in frame 40 and the knock lands in frame 43. The three-frame gap is 120 milliseconds. Give late sounds a positive sign.

Now try two knocks. One lands 120 ms late and the other 120 ms early. The signed mean is zero. Keep the individual offsets and their absolute values to see how far each knock missed its cue.

### Research paper

[LTX-2: Efficient Joint Audio-Visual Foundation Model · arXiv v1 · 2026-01-06](https://arxiv.org/abs/2601.03233v1)

[This month in AI](/ai/month/2026-01/)

## Reflections

Mark the frame of each of three knocks and the onset of each sound. The third pair can expose drift that a check of the opening second would miss.

## A question to consider

After trimming half a second from the opening, what would give sound and picture a common reference?
