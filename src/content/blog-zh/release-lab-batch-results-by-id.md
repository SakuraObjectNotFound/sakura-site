---
title: "批量聊天结果需要一张请求编号对照表"
description: "LangChain4j 1.19.0 加入 AnthropicBatchChatModel。批量给三段文字分类时，必须能把一条失败结果也放回原来的位置。"
pubDate: 2026-08-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
---

资料归档于 2026-08-15，本站首次发布于 2026-12-12。

LangChain4j 1.19.0 加入 AnthropicBatchChatModel。批量给三段文字分类时，必须能把一条失败结果也放回原来的位置。 [langchain4j/langchain4j 1.19.0 · 2026-08-14](https://github.com/langchain4j/langchain4j/releases/tag/1.19.0)

## 在项目里验证

为三段样本指定稳定的本地编号，保存提交时的编号与文本映射。用测试响应按第三、第一、第二的顺序返回，第二条附上错误。按编号关联后检查三个位置：第一、第三条有标签，第二条保留错误。另送一份缺少第二条响应的样本，让它明确留在待核对清单，别在合并时消失。

## 读后有感

混合成功与失败比“三条全部成功”更能检验展示层。错配的标签往往语法通顺，很少有人凭肉眼看出它属于隔壁那一行。

## 思考

批处理部分失败时，你会给重试任务哪些原始编号？
