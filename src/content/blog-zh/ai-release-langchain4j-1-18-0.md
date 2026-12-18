---
title: "人工审批等待期间重启，代理从哪里接着跑"
description: "审批人去喝杯水，进程先重启了。用 LangChain4j 1.18.0 看看回来后谁还记得要批什么。"
pubDate: 2026-07-18
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
ai: {"kind": "news", "eventDate": "2026-07-17", "source": "https://github.com/langchain4j/langchain4j/releases/tag/1.18.0", "publisher": "langchain4j"}
tags: ["AI News", "langchain4j"]
featured: false
draft: false
---

7 月 17 日发布的 LangChain4j 1.18.0 加入了可在崩溃后恢复的人工审批暂停及续跑。最值得观察的是等待状态、审批决定和后续动作能否一一对应。

## 同一份批复到达两次

设计一项只写本地测试记录的任务，在等待审批时结束进程。重启后以相同流程 ID 恢复，再连续提交两次相同决定；记录恢复的步骤、审批记录数和最终写入次数。

把同一批复送达两次，验收表记两次送达、一个有效决定和一次业务写入。三项分开数，才能发现重放。

## 资料与延伸阅读
- [2026-07-17 · langchain4j 1.18.0](https://github.com/langchain4j/langchain4j/releases/tag/1.18.0)
- [升级 Safetensors 后先核对写入元数据](/zh/blog/ai-release-safetensors-v0-8-0/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感
持久化等待点和让下游写入幂等是两项独立责任。两者都要在重启时间线里有可核对的证据。

## 思考
如果已经写入结果却没来得及记录完成状态，恢复时用什么键识别旧动作？
