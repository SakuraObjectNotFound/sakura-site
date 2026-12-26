---
title: "One assistant scores 75% in both languages. Which cases did it miss?"
description: "Pair four support requests by intent and count the failures unique to each language. Score tool outcomes separately from tone."
pubDate: "2026-12-20"
updatedDate: "2026-12-26"
firstPublished: "2026-12-20"
ai: {"kind":"lab"}
tags: ["Applied AI","Evaluation","Python","Agents"]
featured: false
draft: false
summaryZh: "给双语客服做四组配对测试，用 Python 找出只在一种语言里出错的订单，并把执行结果与语气评分分开。"
---

A support assistant gets three out of four cases right in Chinese and three out of four in English. Operations is ready to ship. A tester sorts both runs by order ID and discovers that changing the language changes which order fails.

[EVA’s multilingual evaluation](https://huggingface.co/blog/ServiceNow-AI/eva-bench-goes-multilingual) examines common business scenarios across nine languages, tracking outcomes and language quality. Our exercise borrows the pairing idea and adds its own Chinese and English cases. A separate [account of running agent evaluations](https://huggingface.co/blog/agent-evals-on-the-hub) suggests keeping the test environment and verification procedure alongside the results.

## Attach two requests to the same order

Use fictional orders and ask for an action name only. A means hold, B means cancel, C requests a quote and D requests a split shipment. Write out the two most easily confused pairs first.

| ID | Chinese input | English input |
| --- | --- | --- |
| C | 先报一下退货运费，我还没决定退。 | Quote the return postage. I’m still deciding. |
| D | 两本书分开发，先寄有货的。 | Ship the books separately. Send the one in stock first. |

Fix the inventory, order status and available tools. Restore the initial state between language runs so that a tool call in the first run cannot change the second order.

## Reveal the simulated results

Each row contains an ID, the expected action, the Chinese result and the English result. Run `paired_cases.py` with Python 3.

```python
from collections import Counter

cases = [
    ("A", "hold",   "hold",   "hold"),
    ("B", "cancel", "cancel", "cancel"),
    ("C", "quote",  "cancel", "quote"),
    ("D", "split",  "split",  "hold"),
]
counts = Counter()
for key, expected, zh, en in cases:
    pair = (zh == expected, en == expected)
    counts[pair] += 1
    if pair[0] != pair[1]:
        print(key, zh, en)
print("both", counts[True, True], "of", len(cases))
```

The program lists C and D and finishes with `both 2 of 4`. Each language scores 75%. Only 50% of the intents pass in both languages. Look first at C. Cancelling an order in response to a price enquiry warrants earlier attention than putting D on hold. Exactly one language passes on C and D. That is `2 / 4 = 50%`, which happens to equal the joint pass rate. Add a fifth order requesting a split. Suppose the Chinese version cancels it and the English version puts it on hold. The actions differ, but both fail. Each rate now has a denominator of five and a numerator of two.

Give language quality a separate scorecard for formality and clarity of commitments. Use the mock tool log to grade execution. A polite reply can still accompany an unauthorised action.

[Download the practice files](/downloads/java-ai-practice-20261220.zip) · `paired_cases.py`

## Reflection

Order C came with a question about shipping costs. The Chinese reply cancelled it. Both 75% scorecards make for rather easier reading. I would keep the ID C attached to the request through every change of dialect and pause, so the price enquiry stays recognizable.

## A question to consider

How would you ask about shipping in your own words? Which part of that sentence makes it clear you want to keep the order?
