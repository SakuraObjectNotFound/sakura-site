---
title: "把助手接进审批流程：草稿、预览和提交由谁负责"
description: "助手提议换个开会时间，全组的日历先别急着动。用虚构日程演练查询、预览、确认和提交。"
pubDate: 2026-11-03
firstPublished: 2026-12-12
ai: {"kind": "guide", "topic": "connections"}
tags: ["AI 教程", "工具与技能"]
featured: false
updatedDate: "2026-12-18"
draft: false
---

## 先看改期建议，再决定是否通知

练习台账只有“设计会，周二 10 点，参与者甲和乙”。让工具 A 读取记录，让助手生成建议改期，再由人核对日期、时区、收件人和影响范围。工具 B 代表最终写入；练习时只在纸上登记它有没有被调用。

## 试着这样做

> 把设计会改到周三 14 点，先生成改动预览。列出原时间、新时间、时区、参会人和仍缺少的资料。只有收到针对这份预览的明确批准后才进入提交。若我只回复“我看到了”，保留草稿。

## 怎样检查结果

分别测试取消、含糊回复和明确批准。前两种在本地写入台账应为零，第三种才允许一条。若批准后内容发生变化，重新生成预览再确认。实际实现时由应用验证权限并约束写入，按钮与提示词负责让意图清楚可见。

## 参考资料

- [Building effective agents · 2024-12-19](https://www.anthropic.com/research/building-effective-agents)
- [Model Context Protocol · Tools · 2025-11-25](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/2025-11-25/docs/specification/2025-11-25/server/tools.mdx)
- [同主题教程](/zh/ai/guides/#connections)

## 读后有感

“同意改期”需要指向一个具体版本。否则用户同意的是周三下午，工具最后提交的可能已经是别的时间。

## 思考

你会把哪些字段与一次批准绑在一起？
