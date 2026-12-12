---
title: "Code2World 把下一屏写成可渲染的代码"
description: "Code2World 研究界面操作后的画面预测，用可渲染代码表示下一屏。一个按钮是否仍存在、文字是否挤出了边框，都能在渲染结果里单独核对。"
pubDate: 2026-02-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-10", "source": "https://arxiv.org/abs/2602.09856v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
updatedDate: 2026-12-12
draft: false
---

## 把按钮上的两个字换成长句

做一张订单页，点“退货”后弹出确认框。先对照预测画面检查订单号和按钮，再把按钮文案换成“确认退回这两件商品”。

用同一段预测代码分别渲染 360 像素和 1024 像素宽的页面。把按钮是否可见、文字是否完整和弹框是否遮住总价分开记录，能从一次截图差异里找到要修的布局规则。

### 论文原文

[Code2World: A GUI World Model via Renderable Code Generation · arXiv v1 · 2026-02-10](https://arxiv.org/abs/2602.09856v1)

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

我会为一个展开菜单同时保存操作前截图、点击位置和展开后的选项。颜色有偏差与少了一个可选项，给后续任务带来的影响不同。

## 思考

如果第二屏外观一致，怎样检查键盘还能不能选中第二项？
