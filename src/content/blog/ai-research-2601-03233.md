---
title: "How LTX-2 keeps sound in time with a picture"
description: "Did the knock arrive before the knuckles? Follow timing cues between the audio and video branches of LTX-2."
pubDate: 2026-01-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-06", "source": "https://arxiv.org/abs/2601.03233v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
updatedDate: "2026-12-18"
draft: false
summaryZh: "手还没碰到门，敲门声先响了？沿着 LTX-2 的音画分支找时间线索，给声画同步做个体检。"
---

LTX-2 brings audio and video generation together. This exercise isolates one event, the gap between a knuckle touching a door and the sound it makes.

## Worked example · What do three frames sound like?

Take a test clip recorded at 25 frames per second. A knuckle touches the door in frame 40 and the knock lands in frame 43. The three-frame gap is 120 milliseconds. Give late sounds a positive sign.

Now try two knocks. One lands 120 ms late and the other 120 ms early. The signed mean is zero. Keep the individual offsets and their absolute values to see how far each knock missed its cue.

### Research reference

[LTX-2: Efficient Joint Audio-Visual Foundation Model · arXiv v1 · 2026-01-06](https://arxiv.org/abs/2601.03233v1)

[This month in AI](/ai/month/2026-01/)

## Reflections

Mark the frame of each of three knocks and the onset of each sound. The third pair can expose drift that a check of the opening second would miss.

## A question to consider

After trimming half a second from the opening, what would give sound and picture a common reference?
