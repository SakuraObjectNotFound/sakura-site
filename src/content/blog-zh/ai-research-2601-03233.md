---
title: "LTX-2 怎样让敲门声对上画面"
description: "手还没碰到门，敲门声先响了？沿着 LTX-2 的音画分支找时间线索，给声画同步做个体检。"
pubDate: 2026-01-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-06", "source": "https://arxiv.org/abs/2601.03233v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
updatedDate: "2026-12-18"
draft: false
---

LTX-2 把画面和声音放进同一个生成任务。下面只测一个容易定位的事件，敲门声和指节碰到门的画面差了几帧。

## 案例 · 差三帧，听起来有多远？

在一段每秒 25 帧的测试视频里，手指在第 40 帧碰到门，敲击声到第 43 帧才响。两者差了三帧，也就是 120 毫秒。把这个偏差写成带符号的数，规定声音晚到为正。

再录两次连续敲门。第一次晚 120 毫秒，第二次早 120 毫秒，平均偏差恰好为零。保留每次的偏差和绝对值，才看得出两声都没对准。

### 研究出处

[LTX-2: Efficient Joint Audio-Visual Foundation Model · arXiv v1 · 2026-01-06](https://arxiv.org/abs/2601.03233v1)

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

给三次敲门逐一记下画面帧号和声音起点。第三次若渐渐错开，比抽看开头一秒更容易发现累计偏移。

## 思考

剪掉开头半秒后，拿什么作为声音和画面的共同参照？
