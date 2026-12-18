---
title: "OmniLottie 生成的动画还能怎样编辑"
description: "动画交稿后收到一句「再往左一点」。看看 OmniLottie 把形状和动作写成指令后，还有哪些地方能改。"
pubDate: 2026-03-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-02", "source": "https://arxiv.org/abs/2603.02138v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
updatedDate: "2026-12-18"
draft: false
---

OmniLottie 以矢量动画为对象。交付给下一位设计师时，能否独立修改颜色和时间，比播放一次更能说明文件还能怎样编辑。

## 案例 · 改一次颜色，留住原来的节拍

给一个会跳动的圆点做交付测试。先把圆点从蓝色改成橙色，再把第二次弹起推迟四帧，保存两份独立的修改记录。

逐帧看第一次弹起能否保持原样。如果改颜色时必须重画轨迹，或者第二次改动把第一次也推迟了，接手的人就得额外花时间拆开这些属性。

### 研究出处

[OmniLottie: Generating Vector Animations via Parameterized Lottie Tokens · arXiv v1 · 2026-03-02](https://arxiv.org/abs/2603.02138v1)

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

我会要求只延长一个圆的停顿，把背景和其他图层留在原时间轴上。预览播放正确、编辑后仍可独立移动图层，是两次不同的验收。

## 思考

如果客户要换品牌色，交付物中哪个属性应当最容易找到？
