---
title: "A joint AI acceptance review for product, editorial and Java teams"
description: "Review a numerical summary for usefulness, factual accuracy and fidelity to its tool result."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Role Skills", "AI"]
draft: false
summaryZh: "把一份带数字的摘要分别交给三个岗位，核对目标、事实和工具返回值。"
ai: {"kind": "roles"}
---
“Eighty customers want a restock, we have twelve units left and we can ship every order today.”

Could any one reviewer sign off on this fictional update? Give each person one card. Working alone, cover the other two rows. Circle only the words your card can confirm or disprove.

| Card | Original record |
| --- | --- |
| Product | Decide whether to promise this group dispatch today. One unit per person. No order details yet. |
| Editorial | Q1 counts 80 survey respondents. Q2 shows 15 of them want a restock of P-12. Q3 shows 20 of the respondents are new customers. |
| Engineering | Warehouse record W7 lists 12 units of P-12 on hand, four reserved. Assume no other restrictions on sales. |

Before putting down your card, write one question for the others. How many of those fifteen actually ordered? None of the cards says.

<span id="case-ai-roles-product-owner"></span>

## Can product put a suggestion on the calendar?

Send the assistant these three possible meeting extracts separately. Ask for a decision, an owner and a deadline, with the words that support each.

| Minutes | What the summary may say |
| --- | --- |
| “We agreed Lin will check the orders before Wednesday.” | Agreed task, Lin, before Wednesday. |
| “We agreed to check the orders before Wednesday. We haven’t picked anyone yet.” | Keep the task and deadline. Leave the owner open. |
| “I suggest shipping everything today.” “The warehouse hasn’t replied. Let’s discuss it tomorrow.” | Shipping today is a suggestion. Discuss it tomorrow. Nobody was assigned to dispatch orders today. |

Ask a colleague to score the third answer independently. If you disagree about “tomorrow,” try filling two boxes, one for the next discussion and one for dispatch. The transcript supplies a date for only the first.

[Instruction-Following Eval · 2023-11-14](https://arxiv.org/abs/2311.07911v1)

<span id="case-ai-roles-editor-evidence"></span>

## Follow the figures back to the survey

The assistant adds, “New customers grew by 25%.” Check Q1 and Q3. The calculation `20 ÷ 80 = 25%` supports “One quarter of the respondents were new customers.” A growth claim would need a comparable count from an earlier period.

Use Q2 to change 80 to 15 in the restock claim. Keep that 15 out of the orders column. New customers can also be among those requesting a restock, so adding the two counts won’t give you a reliable total of distinct people.

[NIST AI 600-1 · 2024-07-26](https://doi.org/10.6028/NIST.AI.600-1)

<span id="case-ai-roles-java-integrator"></span>

## Give a Java engineer a lookup someone else can replay

Define a read-only tool named `lookup_stock`. It accepts a product code, `sku`, and returns a request ID, status and available quantity. Fill in the quantity only when the item is found. Here are three simulated calls, including a deliberate timeout.

| Request | Input | Expected status | Available | Evidence |
| --- | --- | --- | --- | --- |
| R1 | P-12 | ok | 8 | 12 − 4 in W7 |
| R2 | Unlisted P-99 | unknown | Blank | No such item |
| R3 | P-12 | timeout | Blank | Keep R3 for a later check |

Ask a colleague to trace R1 back to W7. Make a copy of W7 for the test. Set the reservation to zero on the copy alone. A lookup on that copy should return 12. If all fifteen order one each, the shortfall drops from seven to three. If R3 reports zero stock on a timeout, send that draft back too.

Back at the original W7, all three can sign this report. “Of 80 respondents, 15 asked for a restock. We have eight units of P-12 available. If all fifteen order one each, we’ll be seven short. We need to check actual orders before promising dispatch today.”

[MCP · Tools · 2025-11-25](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/2025-11-25/docs/specification/2025-11-25/server/tools.mdx)

## Reflection

P-12, twelve units on hand. That second twelve deserves a pause. With four units reserved, only eight are available. Good thing we don’t have to rename the product P-8. As for filling all the orders, I haven’t even seen the order count yet.

## A question to consider

Six people have now ordered one each. The last successful check showed eight available, but the new lookup timed out. Write the last line of the report so it distinguishes the earlier count from what you can promise to ship today.
