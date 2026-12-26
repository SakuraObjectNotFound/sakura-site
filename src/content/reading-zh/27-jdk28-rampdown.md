---
category: "technology"
weight: 27
title: "从 JDK 28 的十二月来信开始做兼容性测试"
description: "同一段回复在结束前断开。换个 JDK，客户端还能分清是答完了，还是断流了？"
byline: "OpenJDK Quality Outreach · 阅读室导读"
signal: "十二月技术通信"
sourceLabel: "阅读 Inside Java 发布页"
readBasis: "依据十二月 Quality Outreach 通信整理；兼容性实验由阅读室设计。"
authorNote: "最叫我犯难的结果，恐怕是两边都亮绿灯。少了结束事件，客户端照样把半截话当成完整回答。工单上要是只问“升级有没有引入新问题”，我打个勾就能收工。可下回谁来告诉读者，那句“请务必”后面还少了半行？"
question: "两个 JDK 版本下，客户端都把断流报成成功。这次升级又修好了另一个等不得的问题。要满足什么条件，你才肯照常发版？"
sourceUrl: "https://inside.java/2026/12/09/quality-heads-up/"
sourceDate: "2026-12-09"
publicDomain: false
---

## 通信中的时间点

OpenJDK 的十二月通信报告 JDK 28 进入 Rampdown Phase One，正式发布当时计划在 2027 年 3 月 9 日。对维护 Java 客户端的人，这是提前用早期访问构建跑兼容性测试的窗口。[通信全文](https://www.eclipse.org/lists/jetty-dev/msg03786.html)

## 给模型客户端准备一组可重放的响应

可以从一条虚构的客服问题开始，用本地 HTTP 服务按固定顺序发出三个 SSE 事件：一段中文、一段带转义引号的文本，以及结束事件。再做一个变体，在结束事件前断开连接。在当前 JDK 和待测 JDK 上各跑一次完整样本和断流样本，共四次。比较同一样本的两次结果时，只更换 JDK，客户端依赖和参数保持一致。这个实验检查的是客户端的解码、完成标记和错误处理。

为每次执行记录 JDK 完整构建号、收到的事件数量、拼好的文本和终止原因。若某一侧丢了半个字符，缩短样本直到只剩能复现问题的两个数据块。若两侧都把断流记成成功，那同样值得修复，只是现有证据还不能把问题归因于升级。
