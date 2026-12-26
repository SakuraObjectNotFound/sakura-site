---
title: "One assistant scores 75% in both languages. Which cases did it miss?"
description: "Pair four support requests by intent and find the action labels that fail in just one language. Then evaluate simulated calls and tone separately."
pubDate: "2026-12-20"
updatedDate: "2026-12-26"
firstPublished: "2026-12-20"
ai: {"kind":"lab"}
tags: ["Applied AI","Evaluation","Python","Agents"]
featured: false
draft: false
summaryZh: "给双语客服做四组配对测试，用 Python 找出只在一种语言里选错动作的订单，再分别评估模拟执行和回复语气。"
---

A support assistant gets three out of four cases right in Chinese and three out of four in English. Operations is ready to ship. A tester sorts both runs by order ID and discovers that changing the language changes which order fails.

[EVA’s multilingual evaluation](https://huggingface.co/blog/ServiceNow-AI/eva-bench-goes-multilingual) examines common business scenarios across nine languages, tracking outcomes and language quality. Our exercise borrows the pairing idea and adds its own Chinese and English cases. A separate [account of running agent evaluations](https://huggingface.co/blog/agent-evals-on-the-hub) suggests keeping the test environment and verification procedure alongside the results.

## Attach two requests to the same order

Use fictional orders and ask for an action name only. A means hold, B means cancel, C requests a quote and D requests a split shipment. Write out the two most easily confused pairs first.

| ID | Chinese input | English input |
| --- | --- | --- |
| C | 先报一下退货运费，我还没决定退。 | Quote the return postage. I’m still deciding. |
| D | 两本书分开发，先寄有货的。 | Ship the books separately. Send the one in stock first. |

Use the same inventory and order state in both languages. This round compares action names only. Record each input and output and leave the orders untouched.

## Reveal the simulated results

Each row in `cases` contains an ID, the expected action, the Chinese result and the English result. Save the script as `paired_cases.py` and run `python paired_cases.py` with Python 3.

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

Read `C cancel quote` as the order ID followed by the Chinese and English actions. The customer only asked about postage, yet the Chinese response would cancel the order. On `D split hold`, English would hold an order that should be split. I would block C first if these labels were about to reach an order system.

The last line, `both 2 of 4`, counts something else. Chinese gets A, B and D right. English gets A, B and C right. Each scores 75%. The overlap is just A and B, or 50%.

Add a fifth order that requires a split. Suppose Chinese picks `cancel` and English picks `hold`. Both miss `split`. The script leaves that order off the list with C and D because it prints only cases where exactly one language passed. Two orders still pass in both languages and another two in just one, each group now accounting for 2/5.

To test execution in a later round, connect mock tools, reset the order for each run and score the calls in the log. Then ask for a customer reply and grade tone and clarity of commitments separately. Flag unauthorised actions even when the reply is polite.

[Download the practice files](/downloads/java-ai-practice-20261220.zip) · `paired_cases.py`

## Reflection

On the English scorecard, C gets a quote. In Chinese the order nearly disappears. Good thing this time we only asked for action labels. When we try the same request in a local dialect, I want that C on the record so I can recognise the order.

## A question to consider

Try C again. “If I send it back, who pays the postage? Leave the order alone for now.” Which of the four existing labels is the closest fit? Can that label alone tell you who pays?
