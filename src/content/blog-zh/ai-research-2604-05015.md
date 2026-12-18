---
title: "Video-MME-v2 怎样拉开视频理解题的难度"
description: "暂停一下就能答的题，和得看完前因后果的题，难在哪儿？拆开 Video-MME-v2 的考卷看看。"
pubDate: 2026-04-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-06", "source": "https://arxiv.org/abs/2604.05015v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
updatedDate: "2026-12-18"
draft: false
---

Video-MME-v2 关注视频理解评测。用同一段录像出三道题，分别留下错题编号，才能看出困难发生在辨认还是推断。

## 案例 · 给同一段录像出三道题

用一段收拾书桌的录像。先问杯子是什么颜色，再问谁把杯子放到窗边，最后问放杯子和合上笔记本哪个动作在前。

给每题标出足够作答的最短片段。若模型认得杯子却答错先后，回看片段是否覆盖两个动作，能区分取帧遗漏和时序判断失误。

### 研究出处

[Video-MME-v2: Towards the Next Stage in Benchmarks for Comprehensive Video Understanding · arXiv v1 · 2026-04-06](https://arxiv.org/abs/2604.05015v1)

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

我会用同一段做饭视频问两个问题：出现了哪些碗，哪只碗在打蛋后被移走。第一问答对而第二问答错时，改进方向已具体到事件顺序。

## 思考

怎样挑选镜头，让第二题无法只靠最后一帧猜中？
