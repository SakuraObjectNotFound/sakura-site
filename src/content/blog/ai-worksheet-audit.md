---
title: "Tracking a bad input through a correct spreadsheet formula"
description: "Trace page numbers, cells and formula dependencies in a reversible worksheet test."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["AI Guide", "Workflows"]
draft: false
summaryZh: "沿着页码、单元格和公式依赖，做一次可以反向追溯的表格验收。"
ai: {"kind": "guide", "topic": "work"}
---

A scan says 18. OCR reads 81 and a formula adds 75 to produce 156. Typing 93 into the total only postpones the problem. Put source page, input cell, corrected value and dependent formula on one row. Fix the input and watch the total change on its own.

## Reproduce it in a blank worksheet

Set B2 to 81, B3 to 75, B4 to `=SUM(B2:B3)` and C2 to source page 5. Work on a copy. Correct B2 to 18 and expect 93. Change C2 to 6 and expect 93 again. Insert a refund of −3 before row 3 and inspect the relocated total. It should be 90.

If changing the page moved the total, inspect the referenced rectangle. If the refund had no effect, check for a text cell and inspect the range after insertion. Restore the source page after the test.

<span id="case-ai-guide-scan-cell-proof"></span>

## Keep a source location for every important number in a scanned table

### Tracing a cell back to page five

Use the fixture “page 5; item A, quantity 5, unit price 15; item B, quantity 2, unit price 9”. The page does not print a total. Prepare three fields: source value, location and derived value. Some OCR services return boxes. With text input, row and column labels provide a location.

**Exercise**

> Create a table of items. Give page, row and column for each quantity and price. Calculate each line value separately and label it as derived. Distinguish the two fives in the fixture and identify the one used for quantity.

**Check**

A should total 75, B should total 18 and the sum should be 93. Change the page number to 6 and repeat. All amounts should remain the same. A changed total exposes a page decoration being used as business data.

<span id="case-ai-guide-sheet-formula-check"></span>

## Ask for a spreadsheet formula and test it with three edits

### Three edits that test the formula

Open a fresh sheet and enter Item, Quantity and Price in A1:C1. The next rows are Notebook, 2, 8 and Pen, 3, 4. Calculate the expected total first: two times eight plus three times four equals 28. Work in a copy and give the assistant just this column layout.

**Exercise**

> Give me a total-value formula for Excel or Google Sheets. Quantity is in column B and price in column C. Row 1 contains headers. Reserve through row 100. Explain how blank rows behave and specify expected totals for three manual edits.

**Check**

In E2 try `=SUMPRODUCT(B2:B100,C2:C100)`. Leave rows 4 through 100 blank and verify the total is 28. If a row has a quantity but no price, check the original document before treating the item as free. Use the argument separator required by your spreadsheet locale. Starting from the original each time, set pen quantity to zero for 16, change notebook price to nine for 30, or append Clip, 1, 5 for 33. Reset between edits.

## Sources

- [Mistral AI · OCR 4 · 2026-06-23](https://mistral.ai/news/ocr-4/)
- [ChatGPT for Excel · 2026-03-05](https://openai.com/index/chatgpt-for-excel/)
- [Sheets canvas · 2026-08-13](https://blog.google/products-and-platforms/products/workspace/sheets-canvas-for-google-sheets-spreadsheets/)

## Reflection

My favourite test for this sheet sounds gloriously irrelevant. Change the source page from 5 to 6 and the corrected total should stay at 93. If it goes up by one, check which column slipped into the sum. The reversed digits still need fixing in the input cell.

## A question to consider

A screenshot shows a total of 93. What else would you ask for to check whether the original 81 was actually corrected to 18?
