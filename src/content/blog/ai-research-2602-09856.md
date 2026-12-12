---
title: "Code2World represents the next screen as renderable code"
description: "Code2World predicts the state after a GUI action using code that can render the next screen. A reviewer can inspect whether a button survives and whether its label still fits."
pubDate: 2026-02-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-10", "source": "https://arxiv.org/abs/2602.09856v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
updatedDate: 2026-12-12
draft: false
summaryZh: "Code2World 研究界面操作后的画面预测，用可渲染代码表示下一屏。一个按钮是否仍存在、文字是否挤出了边框，都能在渲染结果里单独核对。"
---

## Give the button a longer label

Start with an order page that opens a confirmation dialog when someone chooses “Return”. Check the order number and buttons in the predicted screen. Then change the label to “Confirm return of both items”.

Render the same predicted code at widths of 360 and 1,024 pixels. Track the button’s visibility, label clipping and any overlap with the total separately. Those checks point to layout rules worth inspecting.

### Research paper

[Code2World: A GUI World Model via Renderable Code Generation · arXiv v1 · 2026-02-10](https://arxiv.org/abs/2602.09856v1)

[This month in AI](/ai/month/2026-02/)

## Reflections

For an expanding menu I would save the initial screenshot, click location and expected choices. A colour shift and a missing choice have different consequences for the next step.

## A question to consider

If the screens look identical, how would you test whether the second option remains reachable by keyboard?
