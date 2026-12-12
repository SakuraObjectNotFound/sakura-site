---
title: "Ask for a spreadsheet formula and test it with three edits"
description: "Generate an Excel or Sheets formula and check ordinary values, zero quantity and an added row. A blank practice workbook is enough."
pubDate: 2026-08-18
firstPublished: 2026-12-12
ai: {"kind": "guide", "topic": "work"}
tags: ["AI Guide", "Workflows"]
featured: false
draft: false
summaryZh: "让助手生成一条 Excel 或 Sheets 公式，检查普通数值、零数量和新增行。你可以把样本直接打进任意练习工作簿。"
---

Archive date 2026-08-18. First published here on 2026-12-12.

## Prepare the exercise

Enter headers Item, Quantity and Price in A1:C1. The next rows are Notebook, 2, 8 and Pen, 3, 4. Calculate the expected total first: two times eight plus three times four equals 28. Work in a copy and give the assistant just this column layout.

## Try it

> Give me a total-value formula for Excel or Google Sheets. Quantity is in column B and price in column C. Row 1 contains headers. Reserve through row 100. Explain how blank rows behave and specify expected totals for three manual edits.

## Check the result

In E2 try =SUMPRODUCT(B2:B100,C2:C100). Use the argument separator required by your spreadsheet locale. Starting from the original each time, set pen quantity to zero for 16, change notebook price to nine for 30, or append Clip, 1, 5 for 33. Reset between edits.

## Sources

- [ChatGPT for Excel · 2026-03-05](https://openai.com/index/chatgpt-for-excel/)
- [Sheets canvas · 2026-08-13](https://blog.google/products-and-platforms/products/workspace/sheets-canvas-for-google-sheets-spreadsheets/)
- [More guides on this topic](/ai/guides/#work)

## Reflections

Adding a row makes a missed range visible. The explicit limit of row 100 also tells the next maintainer when the sheet needs extending.

## A question to consider

How would you keep this check useful when row 101 arrives?
