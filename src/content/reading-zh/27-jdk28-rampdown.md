---
category: "technology"
weight: 27
title: "从 JDK 28 的十二月来信开始做兼容性测试"
description: "JDK 升级了，模型回答也变了。先把旧答案存好，看看兼容性测试能少猜几回。"
byline: "OpenJDK Quality Outreach · 阅读室导读"
signal: "十二月技术通信"
sourceLabel: "阅读 Inside Java 发布页"
readBasis: "依据十二月 Quality Outreach 通信整理；兼容性实验由阅读室设计。"
authorNote: "在两个 JDK 上同时调用在线模型，即使结果不一样，我也说不清是谁变了。把一次回复保存下来再重放，就能拿着同一段字节去问一个具体的问题：两个运行时究竟在哪里开始读出不同的东西？这比在升级单上写一句“模型偶尔答错”更容易交接。"
question: "旧版能通过的样本在新 JDK 上失败了。你会怎样区分运行时差异和同一天更新的依赖？"
sourceUrl: "https://inside.java/2026/12/09/quality-heads-up/"
sourceDate: "2026-12-09"
publicDomain: false
---

## 通信中的时间点

OpenJDK 的十二月通信报告 JDK 28 进入 Rampdown Phase One，正式发布当时计划在 2027 年 3 月 9 日。对维护 Java 客户端的人，这是提前用早期访问构建跑兼容性测试的窗口。[通信全文](https://www.eclipse.org/lists/jetty-dev/msg03786.html)

## 给模型客户端准备一组可重放的响应

可以从一条虚构的客服问题开始，用本地 HTTP 服务按固定顺序发出三个 SSE 事件：一段中文、一段带转义引号的文本，以及结束事件。再做一个变体，在结束事件前断开连接。在当前 JDK 和待测 JDK 上各跑一次完整样本和断流样本，共四次。比较同一样本的两次结果时，只更换 JDK，客户端依赖和参数保持一致。这个实验检查的是客户端的解码、完成标记和错误处理。

为每次执行记录 JDK 完整构建号、收到的事件数量、拼好的文本和终止原因。若某一侧丢了半个字符，缩短样本直到只剩能复现问题的两个数据块。若两侧都把断流记成成功，那同样值得修复，只是现有证据还不能把问题归因于升级。
