---
title: "让图片请求在 Spring AI 指标中留下可检查的一笔"
description: "Spring AI 2.0.3 修复了图片请求的 Micrometer 指标缺失。服务能返回图片，只说明用户收到了响应，运维图表还得单独验。"
pubDate: 2026-11-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI News", "spring-ai"]
featured: false
draft: false
---

资料归档于 2026-11-21，本站首次发布于 2026-12-12。

Spring AI 2.0.3 修复了图片请求的 Micrometer 指标缺失。服务能返回图片，只说明用户收到了响应，运维图表还得单独验。 [spring-projects/spring-ai v2.0.3 · 2026-11-20](https://github.com/spring-projects/spring-ai/releases/tag/v2.0.3)

## 在项目里验证

给测试应用接上独立的 MeterRegistry，并在已有图片模型调用的前后各保存一份表项快照。将远端模型换成返回固定结果的本地测试服务，业务路径仍经过原来的模型客户端。比较变化的仪表名称、标签与计数，再重复一次相同请求。用实际产生的名称写断言，避免把一份旧图表的命名猜测写进代码。

## 读后有感

标签里一旦放进完整提示词，每个新提示都可能开出一条时间序列。做两次内容不同的请求，也是检查指标基数的机会。

## 思考

你的图表需要知道图片请求的是哪一类任务，还是每一条原始提示词？
