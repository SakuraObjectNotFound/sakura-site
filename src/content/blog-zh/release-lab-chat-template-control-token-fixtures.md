---
title: "把控制标记当作普通引文时，聊天模板如何分词"
description: "Transformers 5.25.1 修复了聊天模板对分词器控制标记清理设置的处理。把文档中的一个标记名放进用户引文，就能构造一个小型回归样本。"
pubDate: 2026-12-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI News", "transformers"]
featured: false
draft: false
---

Transformers 5.25.1 修复了聊天模板对分词器控制标记清理设置的处理。把文档中的一个标记名放进用户引文，就能构造一个小型回归样本。 [huggingface/transformers v5.25.1 · 2026-12-02](https://github.com/huggingface/transformers/releases/tag/v5.25.1)

## 在项目里验证

固定本地分词器修订版，从它自己的设置中选一个控制标记，再准备一条普通文本和一条在句中引用该标记的文本。把两条都作为单一用户消息交给同一模板，只观察模板输出和 token ID。为应用选用的清理设置保留一份预期结果；真实的消息边界可用另一条包含两个独立消息的样本作对照。

## 读后有感

两个输出看起来都带尖括号，人眼仍然分不出它们是否占用了同一个特殊 ID。把 ID 序列保存在回归测试里，比截一张页面图更能说明变化。

## 思考

当你更换模板但沿用同一个分词器时，哪一份预期需要重新核对？
