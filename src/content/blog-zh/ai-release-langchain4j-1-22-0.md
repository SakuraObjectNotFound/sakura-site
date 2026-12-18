---
title: "把提示词缓存命中记到哪一次请求"
description: "提示词缓存省了钱，功劳记在谁头上？沿着 LangChain4j 1.22.0 的 Anthropic 请求逐笔核对。"
pubDate: 2026-10-09
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
ai: {"kind": "news", "eventDate": "2026-10-08", "source": "https://github.com/langchain4j/langchain4j/releases/tag/1.22.0", "publisher": "langchain4j"}
tags: ["AI News", "langchain4j"]
featured: false
draft: false
---

10 月 8 日的 LangChain4j 1.22.0 在 Anthropic 集成里增加了自动提示词缓存和 TTL 支持。模板相似度不能直接替代服务方返回的用量字段。

## 改动前缀的第一个字

依次发一个固定前缀请求、一个只改末尾问题的请求、一个改前缀的请求。分别保留模型、前缀版本、写入与读取用量、请求时间。若要观察过期，要把间隔也纳入实验记录。

先请求两次完全相同的前缀，再改第一个字。保留提供方返回的命中计数，别仅凭第二次较快就判定命中。

## 资料与延伸阅读
- [2026-10-08 · langchain4j 1.22.0](https://github.com/langchain4j/langchain4j/releases/tag/1.22.0)
- [分开检查 ONNX 的 IR 版本与算子集](/zh/blog/ai-release-onnx-v1-23-0/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感
同一种模板可能走不同模型或过期窗口。我会按请求读回用量，再汇总到模板层。

## 思考
如果请求重试了一次，两次缓存读写应怎样进入成本账本？
