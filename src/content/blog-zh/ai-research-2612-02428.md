---
title: "把视频模型当渲染器时，脚本要交付什么"
description: "导演说「拍得好看点」，渲染器还得追问站哪儿。读一篇视频生成综述，看看脚本要交代哪些场景和走位。"
pubDate: 2026-12-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-01", "source": "https://arxiv.org/abs/2612.02428v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
updatedDate: "2026-12-18"
draft: false
---

把模型当作渲染器，就得先分清哪些要求由脚本锁定，哪些细节留给画面发挥。下面把方向和时间写成可核对的条件。

## 案例 · 让同一份分镜生成三遍

写一条简单的分镜要求。红伞从画面左侧进入，在第二秒经过路灯，最后从右侧离开。把伞的方向、经过路灯的时刻和离开的位置列成三项验收条件。

连续生成三个版本。按同一时间点截帧，检查必需动作，再单独评价雨量、倒影和光色。下一次改脚本时，就知道哪些位置还需要给出更明确的提示。

### 研究出处

[Video Models as Generative Renderers: Foundations, Interfaces, Systems, and Beyond · arXiv v1 · 2026-12-01](https://arxiv.org/abs/2612.02428v1)

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

给咖啡馆场景画一条相机轨迹，并把招牌位置定为验收条件。我会允许桌面纹理自由变化，同时检查每个关键帧里招牌是否还在指定位置。

## 思考

如果客户要求复用同一轨迹再换季节，哪些输入应当单独保存？
