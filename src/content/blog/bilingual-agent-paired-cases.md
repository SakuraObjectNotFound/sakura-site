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

The script lists orders where exactly one language passed. In `C cancel quote` the ID is followed by the Chinese and English choices. The expected action is omitted. Next come `D split hold` and the summary, `both 2 of 4`. Each language scores 75%. Only 50% of the intents pass in both languages. Look first at C. The customer asked about return postage and the Chinese reply chose cancel. If a system were to act on those labels, I’d intercept C before worrying about the hold on D. Exactly one language passes on C and D. That is `2 / 4 = 50%`, which happens to equal the joint pass rate. Add a fifth order requesting a split. Suppose the Chinese output is `cancel` and the English output is `hold`. Both miss the expected label, `split`. Each rate now has a denominator of five and a numerator of two.

To test execution in a later round, connect mock tools, reset the order for each run and score the calls in the log. Then ask for a customer reply and grade tone and clarity of commitments separately. Flag unauthorised actions even when the reply is polite.

[Download the practice files](/downloads/java-ai-practice-20261220.zip) · `paired_cases.py`

## Reflection

Both scorecards say 75%. I’d still pull out order C. The customer asked about return postage and the Chinese reply chose cancel. I’m glad this run only asked for a label. Next time I try a different dialect, I’ll keep the same ID so I can find C again.

## A question to consider

You want a price for return postage and you’re still deciding whether to send the item back. How would you say that to an agent so they know all you want for now is a quote?
