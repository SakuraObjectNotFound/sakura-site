---
title: "暂停等人审核时，监控页面应该显示什么"
description: "LangChain4j 1.24.0 的 AgentMonitor 增加了对暂停状态的支持。同样是几十秒没有新输出，可能是模型还在生成，也可能是流程正等人签字。"
pubDate: 2026-11-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
---

资料归档于 2026-11-19，本站首次发布于 2026-12-12。

LangChain4j 1.24.0 的 AgentMonitor 增加了对暂停状态的支持。同样是几十秒没有新输出，可能是模型还在生成，也可能是流程正等人签字。 [langchain4j/langchain4j 1.24.0 · 2026-11-18](https://github.com/langchain4j/langchain4j/releases/tag/1.24.0)

## 在项目里验证

给本地演示流程设置一个人工审核点。记录暂停前的最后一条可见事件、等待期间的状态和恢复后的第一条事件。等候期间刷新监控页，核对它能把审核中的任务与已经完成的任务区分开。再让第二个任务直接结束，两条记录应同时留在正确的状态栏。

## 读后有感

状态文字会直接决定值班的人下一步去找谁。显示“等待审核”能让他联系审核人，只有一个转圈图标却可能让他去重启服务。

## 思考

审核人离线时，页面上还应留下哪个时间点？
