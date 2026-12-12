---
title: "工具调用获批后取消，怎样验证补偿动作"
description: "12 月 10 日的 LangChain4j 1.25.0 为 AI Services 增加工具审批与策略，并记录了在取消或重新抛出错误时执行工具补偿的改动。审批、执行、补偿各有自己的状态。"
pubDate: 2026-12-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-10", "source": "https://github.com/langchain4j/langchain4j/releases/tag/1.25.0", "publisher": "langchain4j"}
tags: ["AI News", "langchain4j"]
featured: false
draft: false
---

资料归档日为 2026-12-11，本文首次发布于 2026-12-12。

## 这次发布改了什么
12 月 10 日的 LangChain4j 1.25.0 为 AI Services 增加工具审批与策略，并记录了在取消或重新抛出错误时执行工具补偿的改动。审批、执行、补偿各有自己的状态。

## 在自己的项目里怎样验证
用内存里的一张座位表代替外部订单。分三次运行：审批被拒、审批通过后正常完成、预留后取消。分别核对预留次数、释放次数和最终空位数，并保留同一个调用标识。

这是为本篇设计的升级验收练习。结果需以你使用的模型、依赖和设备为准。

## 资料与延伸阅读
- [2026-12-10 · langchain4j 1.25.0](https://github.com/langchain4j/langchain4j/releases/tag/1.25.0)
- [PaCA 微调时怎样核对哪些列在更新](/zh/blog/ai-release-peft-v0-22-0/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感
用户看到取消并不代表库存已经恢复。我会让验收断言读取最终座位状态，并保留补偿失败的重试依据。

## 思考
如果释放座位成功后回执丢失，补偿动作再次执行应当看见什么？
