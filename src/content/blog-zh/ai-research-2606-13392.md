---
title: "MiniMax 稀疏注意力先挑哪些内容来读"
description: "长文档摆上桌，每组查询先翻哪几页？跟着 MiniMax 的稀疏注意力，看键值块怎样进入候选名单。"
pubDate: 2026-06-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-11", "source": "https://arxiv.org/abs/2606.13392v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
updatedDate: "2026-12-18"
draft: false
---

稀疏注意力要选择计算哪些位置。这里借 MiniMax 的研究提出一个文本测试，答对期限仍不能直接推断模型选中了哪些块。

## 案例 · 让答案跨过分块边界

准备一份测试手册，把“退货期限为”和“签收后七天”放在同一块里。再在手册开头补几行，让这句话恰好跨过两个块。

保持问题和答案不变。能看到选块记录时，检查两个块是否都被选中。只有最终回答时，记录两次结果差异，把原因留待有选块数据时再判断。

### 研究出处

[MiniMax Sparse Attention · arXiv v1 · 2026-06-11](https://arxiv.org/abs/2606.13392v1)

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

我会把规则与例外写在相隔很远的两处，再分别问规则、例外及两者冲突时的结论。组合题有助于发现只取到半条证据的情况。

## 思考

把例外从段首移到块边界附近，最先要重新测哪一题？
