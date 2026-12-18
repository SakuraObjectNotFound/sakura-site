---
title: "VideoChat3 提醒读者分别评估长视频与流式提问"
description: "一位考生可以倒带，另一位只能边看边答。读 VideoChat3 时，先看两人各自拿到了哪些画面。"
pubDate: 2026-07-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-16", "source": "https://arxiv.org/abs/2607.14935v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
updatedDate: "2026-12-18"
draft: false
---

VideoChat3 涉及长视频和流式理解。给每个答案加一个最早可以作答的时刻，避免把提前猜中当作已经看见。

## 案例 · 在揭晓之前暂停

录一段拆包视频，前十秒只能看到箱子，第十二秒才露出书。分别在第八秒和第十五秒问“箱子里是什么”。

第一次只给前八秒，允许回答“还看不清”。第二次把已播放的部分补齐。将回答和实际提供的最后一帧一起保存，可以检查模型什么时候有了足够的证据。

### 研究出处

[VideoChat3: Fully Open Video MLLM for Efficient and Generalist Video Understanding · arXiv v1 · 2026-07-16](https://arxiv.org/abs/2607.14935v1)

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

我会在一段拼图视频过半时暂停提问，再放完整段询问同一个位置。前一次可以合理答“尚未出现”，评分表要给这个答案留位置。

## 思考

怎样确保流式测试没有意外拿到后半段字幕？
