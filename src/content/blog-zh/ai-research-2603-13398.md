---
title: "用两栏文档检查千帆 OCR 的阅读顺序"
description: "两栏文字被读成一段，相邻两篇文章就开始隔行聊天。用千帆 OCR 的版面信息检查阅读顺序。"
pubDate: 2026-03-15
updatedDate: "2026-12-18"
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-11", "source": "https://arxiv.org/abs/2603.13398v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
draft: false
---

千帆 OCR 处理的是整页文档。假设一页只错了一处换栏，逐字核对甚至可以得满分，读出的意思却已变了。

## 案例 · 先做一页能看出错序的样稿

在左栏写“订单已发出”和“包裹明天到”，右栏写“发票已开具”和“请查收邮件”。这是一张自制测试页，预期读法是先读完左栏，再读右栏。给四句话依次标上 A、B、C、D。

假如转写结果是 A、C、B、D，四句话里的字可能全对，读者却要在包裹和发票之间来回跳。此时可以对照模型给出的版面信息，看看四个文本块的位置是否正确，再检查导出 Markdown 时的拼接顺序。

## 怎样记录一次测试

分别保存原图、版面信息和转写文本。按块比对用字，再为相邻的 A→B、B→C、C→D 三次衔接逐项打勾。把两栏间距缩小后重试，看看先出现的是错字还是错序。这里的四句话用于说明检查方法，论文的评测数据见下方原文。

[Qianfan-OCR: A Unified End-to-End Model for Document Intelligence · arXiv v1 · 2026-03-11](https://arxiv.org/abs/2603.13398v1)

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

我会在左右栏末尾各放一个容易认出的词，然后检查导出的 Markdown 在哪里换栏。全文搜索两个词都能搜到，仍可能接错段落。

## 思考

遇到跨两栏的脚注，参考阅读顺序应由谁决定？
