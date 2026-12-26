---
title: "Gemini Helium 发布，免费用户能在哪里用？"
description: "在 Gemini 应用里等系统选模型，还是在 API 里指定模型？用一张退款工单算清两种入口的区别。"
pubDate: "2026-12-19"
updatedDate: "2026-12-26"
firstPublished: "2026-12-19"
ai: {"kind": "news", "eventDate": "2026-12-18", "source": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/", "publisher": "Google"}
tags: ["AI 资讯", "Google", "Gemini"]
featured: false
draft: false
---

同事给我看了一条消息，说谷歌的新模型免费了。他打算把客服后台那几千条待分类的工单都交给它。我们先把那几千条放一放，只拿一张虚构的工单来试。

[Google 英文公告](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/)发布于 12 月 18 日，[中文公告](https://china.googleblog.com/2026/12/gemini-helium.html)标注 12 月 19 日。这次上线的 Gemini Helium 面向大量重复请求，也能分担编程助手拆出去的子任务。两个入口，能控制的事情不同。

## 在 Gemini 应用里试用

按照中文公告的脚注，免费用户提交合适的提示时，系统会自动选择 Helium。账号能用 Gemini，也可能在某些对话里用到 Helium。要复测指定模型的效果，先看界面有没有明确给出本次使用的模型。请它在回答里自报家门，不能证明路由结果。

试着输入这样一张工单。

> 昨天下单，今天发现同一件商品便宜了 30 元。能补差价吗？别替我取消订单。请只输出客户诉求、明确禁止的动作、还缺的依据。

可验收的三项分别是申请补差价、不得取消订单，以及需要核对适用的价保政策。若它直接承诺退款，就算回复再快也不能自动发给客户。

## 开发者怎样查免费额度

[Gemini API 价目表](https://ai.google.dev/gemini-api/docs/pricing#gemini-helium)在发布时把 `gemini-helium` 的标准输入和输出列入免费层。先在 AI Studio 查看项目能否选到这个模型、当前计费层级和[实际限额](https://ai.google.dev/gemini-api/docs/rate-limits)。限额按项目计算，给同一项目再建一个密钥不会多出一份额度。免费层的 Google 搜索增强另有限制，价目表还标明免费层数据可用于改进产品。练习请用虚构数据。

假设改用标准付费层，输入 2,000 个 token，计费输出共 400 个 token，已包含思考用量。按公告中每百万输入 1.50 美元、输出 7.50 美元计算，单次费用为 `0.003 + 0.003 = 0.006` 美元。一千次约 6 美元。这里没有计入重试、附加工具或折扣。若预算只有 3 美元，按同样的单次用量最多支持 500 次付费调用。这个数只估算费用，实际能在一分钟内完成多少次还要查项目限额。

## 读后有感

这道算例里，2000 个输入词元和 400 个计费输出词元各占半张账单。那 400 个还算进了思考用量。把分类说明写短些，到底能省多少，我想拿同一批工单再试一遍。核对结果时，先找那句“别替我取消订单”。

## 思考

顾客改口说“补不了差价再取消”。价保政策还没查到，哪句话现在就能记下，哪一步得留到查清以后？
