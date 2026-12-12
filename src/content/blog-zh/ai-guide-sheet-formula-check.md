---
title: "让 AI 写公式，再用三次改值验收"
description: "让助手生成一条 Excel 或 Sheets 公式，检查普通数值、零数量和新增行。你可以把样本直接打进任意练习工作簿。"
pubDate: 2026-08-18
firstPublished: 2026-12-12
ai: {"kind": "guide", "topic": "work"}
tags: ["AI 教程", "工作方法"]
featured: false
draft: false
---

资料归档于 2026-08-18，本站首次发布于 2026-12-12。

## 准备这次练习

在 A1 到 C3 输入三列表头“商品、数量、单价”，再填“本子、2、8”和“笔、3、4”。目标是总金额。先手算 2×8＋3×4＝28。把工作簿复制一份，在副本里测试；只需要把这三列的结构告诉助手。

## 试着这样做

> 给我一条 Excel 或 Google Sheets 可用的总金额公式。数量在 B 列，单价在 C 列，第 1 行是表头，预留到第 100 行。说明空白行怎样处理，并给出三次手工修改后应该看到的总额。

## 怎样检查结果

可在 E2 试用 =SUMPRODUCT(B2:B100,C2:C100)。地区设置若要求分号，按表格软件的分隔符输入。从原始表出发分别试：把笔的数量改为 0，结果 16；把本子的单价改为 9，结果 30；追加“夹子、1、5”，结果 33。每次都恢复原始表再做下一次。

## 参考资料

- [ChatGPT for Excel · 2026-03-05](https://openai.com/index/chatgpt-for-excel/)
- [Sheets canvas · 2026-08-13](https://blog.google/products-and-platforms/products/workspace/sheets-canvas-for-google-sheets-spreadsheets/)
- [同主题教程](/zh/ai/guides/#work)

## 读后有感

在现有范围末尾加一行，常常比盯着公式看半天更容易发现漏算。预留到第 100 行，也提醒维护者什么时候需要扩展表格。

## 思考

如果下个月出现第 101 行，你会怎样让这次检查继续有效？
