---
title: "Code2World represents the next screen as renderable code"
description: "What comes after a click? Code2World hands in its prediction as code you can render and inspect."
pubDate: 2026-02-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-10", "source": "https://arxiv.org/abs/2602.09856v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
updatedDate: "2026-12-18"
draft: false
summaryZh: "按钮按下去，下一屏得拿什么交卷？Code2World 让预测结果变成可以渲染、可以检查的代码。"
---

Code2World represents interface changes in renderable code. Score a dialog’s appearance separately from whether it intercepts the next click. A screenshot covers only the first test.

## Worked example · Give the button a longer label

Start with an order page that opens a confirmation dialog when someone chooses “Return”. Check the order number and buttons in the predicted screen. Then change the label to “Confirm return of both items”.

Render the same predicted code at widths of 360 and 1,024 pixels. Track the button’s visibility, label clipping and any overlap with the total separately. Those checks point to layout rules worth inspecting.

### Research reference

[Code2World: A GUI World Model via Renderable Code Generation · arXiv v1 · 2026-02-10](https://arxiv.org/abs/2602.09856v1)

[This month in AI](/ai/month/2026-02/)

## Reflections

For an expanding menu I would save the initial screenshot, click location and expected choices. A colour shift and a missing choice have different consequences for the next step.

## A question to consider

If the screens look identical, how would you test whether the second option remains reachable by keyboard?
