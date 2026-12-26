---
title: "Will an AI-built worksheet or mini app survive the handover?"
description: "Test second use, from editable formulas to recoverable interface state."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["AI News", "OpenAI", "Google", "AI Research"]
draft: false
summaryZh: "从可改的公式到可恢复的交互状态，给生成界面设计第二次使用测试。"
ai: {"kind": "news", "eventDate": "2026-12-09", "source": "https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/", "publisher": "Google"}
---
Ask AI for a chart of expenses by department. The first version shows two purchases totalling 100 yuan. The next person asks, “We just got a refund. Where do I enter it?” That question tells you whether you handed over a picture or a working ledger.

Hand your colleague a tiny ledger. Entry E1 is 80 yuan spent by Design. E2 is 20 spent by Operations. Record expenses as positive and refunds as negative. Ask for three changes.

1. Add refund R1 for Design, −15 yuan. Design should now show 65 and the total should be 85.
2. Rename Design to Visuals, including historical entries. The 80 and the −15 should stay together under Visuals. The old name should disappear.
3. Save and reload. With all filters cleared, expect three entries, one occurrence of R1 and a total of 85.

The ledger and the following exercises were designed for this article. Dates refer to 2026 product announcements and paper versions. Access to individual features depends on the account.

<span id="case-ai-desk-excel-beta-formulas"></span>

## 03-05 · ChatGPT for Excel enters beta inside the workbook

OpenAI announced the beta of ChatGPT for Excel for building, updating and analysing spreadsheets inside the workbook. A suggestion can now become a change to the cells that feed a report. [OpenAI · 2026-03-05](https://openai.com/index/chatgpt-for-excel/)

**Change the second quantity from 3 to 4**

In a practice sheet put prices 10 and 20 in column A and quantities 2 and 3 in column B. Ask for the total and check it by hand. You should get 10 × 2 + 20 × 3 = 80. Change the 3 in the second row to 4. One extra item brings the total to 100. If it still reads 80, inspect the total cell. Does it contain the number 80 or a formula that refers to the quantity cells?

<span id="case-ai-desk-sheets-canvas"></span>

## 08-13 · Google Sheets introduces interactive canvases over spreadsheet data

Google announced Sheets canvas for building interactive applications over spreadsheet data from a description. The announcement specified English-language and account eligibility at rollout. [Google · 2026-08-13](https://blog.google/products-and-platforms/products/workspace/sheets-canvas-for-google-sheets-spreadsheets/)

**Two guests with one name**

For an event seating plan, put two guests with the same name in a practice sheet and give them distinct registration IDs. Move one guest to another table. Go back to the sheet and check both records by ID. A view that treats names as unique can update the wrong row.

<span id="case-ai-desk-business-agent-minis"></span>

## 12-09 · Google previews specialised agents for repeatable team tasks

Alongside a wider rollout of its business Gemini agent, Google previewed specialised helpers called minis. The announcement described individual and team uses including onboarding, weekly pipeline reports and launch preparation. [Google · 2026-12-09](https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/)

**Replay last week’s report**

Take a weekly status report. Specify the approved source sheet, its owner, the cutoff and the person who reviews the draft. Deliberately leave one project status blank and see whether the helper flags it for the owner. A named reviewer can decide when the report is ready for the team.

<span id="case-ai-desk-playground-game-prototype"></span>

## 10-07 · Google’s Playground turns a short game description into a playable test

Google introduced Playground as an experimental platform for creating, playing and sharing games described in text. A small scoring game offers a visible test of how a written rule becomes behaviour. [Google · 2026-10-07](https://blog.google/innovation-and-ai/technology/ai/playground-experimental-gaming-platform/)

**After blue, grey, blue**

Try three rules: a blue tile earns a point, a grey tile earns none, and the round ends at thirty. Tap blue, grey and blue. Check for scores of one, one and two. Keep tapping blue until the score goes from 29 to 30. That should end the round. Tap blue once more and check that the score is 30 both before and after that extra tap.

<span id="case-ai-research-2602-09856"></span>

## 02-10 · Code2World represents the next screen as renderable code

Code2World represents interface changes in renderable code. Score a dialog’s appearance separately from whether it intercepts the next click. A screenshot covers only the first test.

**Give the button a longer label**

Start with an order page that opens a confirmation dialog when someone chooses “Return”. Check the order number and buttons in the predicted screen. Then change the label to “Confirm return of both items”.

Render the same predicted code at widths of 360 and 1,024 pixels. Look for clipped button text or a dialog that hides the total. If the test page is interactive, try clicking a control on the underlying order outside the dialog and see whether the order changes. Finally, reduce the selection to one item. If the button still says “both”, trace where it gets its count.

[Code2World: A GUI World Model via Renderable Code Generation · arXiv v1 · 2026-02-10](https://arxiv.org/abs/2602.09856v1)

## Reflection

Visuals is 15 yuan up, Operations is 15 down. Add them up and there’s the promised 85. I nearly signed off. Then I remembered nobody had touched the 20 yuan in Operations. Try telling the team their missing money is quite safe in the department next door.

## A question to consider

After a reload, row R1 still shows a 15-yuan refund for Visuals, but the chart shows 80 for Visuals and 5 for Operations. Change the name back to Design and reload. Which two views are worth checking side by side?
