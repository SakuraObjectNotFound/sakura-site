---
title: "用视频追踪一次变化，而非只看末帧"
description: "只看大结局，猜不出谁换了座位。跟着 VBVR 一帧帧找变化，检查模型有没有看懂过程。"
pubDate: 2026-02-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-23", "source": "https://arxiv.org/abs/2602.20159v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
updatedDate: "2026-12-18"
draft: false
---

VBVR 引出一个容易漏测的问题。若两段录像的首尾完全相同，答题者得拿出哪一帧，才能证明中途确实换过位置？

## 案例 · 让两段视频停在同一帧

拍两个球互换位置，再换回来。另拍一段球始终静止的视频，开头和结尾保持一致。只看末帧，两段视频都能答对“红球最后在哪边”。

加问“红球有没有到过右边”，再请回答者指出第一次换位的时刻。把答案对齐到时间轴，能看出它遗漏了哪次移动。

### 研究出处

[A Very Big Video Reasoning Suite · arXiv v1 · 2026-02-23](https://arxiv.org/abs/2602.20159v1)

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

假设红球和蓝球各绕一圈回到原位。最后一帧能回答颜色，却无法证明模型分清了运动方向。我会留一题专问两球第一次交叉之前的位置。

## 思考

把视频倒放后，哪些参考答案必须随之修改？
