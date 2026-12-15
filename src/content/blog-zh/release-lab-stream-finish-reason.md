---
title: "流式回答的最后一个字段也值得写测试"
description: "最后一个字到了，结束原因还在路上。Spring AI 1.0.5 修复了流式调用中 finishReason 的传递问题。用户已看到最后一个词时，应用仍可能需要知道回答是自然结束还是达到输出限制。"
pubDate: 2026-03-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI News", "spring-ai"]
featured: false
draft: false
---

Spring AI 1.0.5 修复了流式调用中 finishReason 的传递问题。用户已看到最后一个词时，应用仍可能需要知道回答是自然结束还是达到输出限制。 [spring-projects/spring-ai v1.0.5 · 2026-03-26](https://github.com/spring-projects/spring-ai/releases/tag/v1.0.5)

## 在项目里验证

用本地测试服务回放两条流：把可见文本设成完全一样，只让末尾携带的结束原因不同。让应用按平时的流程拼接文本，并另行保存结束元数据。两条回答的文本断言应当相同，原因断言应能分开。再回放一次由测试服务中途断开的流，查看 UI 是否把它误标为正常结束。

## 读后有感

若采集逻辑只接收非空文本片段，一条专门携带元数据的末尾事件很容易被漏掉。可见文本做得再完整，也回答不了末尾那个状态问题。

## 思考

读者点“继续生成”时，界面依据的是哪一种结束原因？
