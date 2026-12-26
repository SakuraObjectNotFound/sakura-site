---
title: "A reproducible ticket for an AI code reviewer"
description: "Turn a shipping-label change into a review exercise. Ask the assistant for an input, a call path and a failing assertion, then grade the report."
pubDate: "2026-12-20"
updatedDate: "2026-12-26"
firstPublished: "2026-12-20"
ai: {"kind":"roles"}
tags: ["Applied AI","Code review","Python","Codex"]
featured: false
draft: false
summaryZh: "从一次发货标签改动开始，让助手提交触发输入、调用路径和失败断言。用三份订单判断哪些审查意见值得采纳。"
---

The pull request changes one line. Its author shortened the sender-name logic and described the change as a simpler default. Comments arrive about naming and possible empty values. You have to decide whether to merge.

[Qodo’s account](https://openai.com/business/customer-stories/qodo) discusses which findings developers act on. [Meesho’s case study](https://openai.com/business/customer-stories/meesho-code-review-codex) describes checking findings along call paths and referring higher-risk changes to engineers. Combine those two activities in an interview task. Ask for a ticket another developer can reproduce.

## Give the contract before the diff

Our fictional system lets a sender deliberately leave the display name blank. Only a missing `alias` field triggers a fallback to the name. All supplied values are strings. Give the assistant these rules and the two functions below. Cover up the orders for the first attempt.

> Review the change along the path from order to label. For each finding, include a minimal input, old and new outputs, the affected rule and a runnable assertion. List assumptions that need a product decision separately.

```python
def old_label(order):
    return order["alias"] if "alias" in order else order["name"]

def proposed_label(order):
    return order.get("alias") or order["name"]

orders = [
    {"name": "Lin"},
    {"name": "Lin", "alias": "L"},
    {"name": "Lin", "alias": ""},
]
for i, order in enumerate(orders):
    expected = old_label(order)
    actual = proposed_label(order)
    print(i, repr(expected), repr(actual), expected == actual)
```

## Start the interview with order three

For your own check, save the whole block, including the orders and the loop, as `review_case.py`. Run `python review_case.py`. The first two rows end in `True`. The final row reads `2 '' 'Lin' False`. Index 2 is the third order. The old code preserves the empty string and the proposed code fills in Lin.

A useful ticket might read, “The order contains an empty alias. The proposed label displays the sender’s name. The contract requires a blank label here. The regression check is `assert proposed_label(orders[2]) == ""`.”

Try `return order.get("alias", order["name"])` for the new function body. All three cases pass. This solution assumes that the name always exists because Python evaluates the default argument before calling the method. Try `{"alias": "L"}`. The original returns `"L"` and the shorthand raises `KeyError`. Keep the original membership check if the name may be absent.

[Download the practice files](/downloads/java-ai-practice-20261220.zip) · `review_case.py`

## Reflection

Giving `get` a default gets us through the first three orders. It’s the fourth one that gives me pause. The alias L is right there, yet Python has to evaluate the default `order["name"]` first, and this order has no name. If that’s a valid order, I’d keep the extra check and look up the name only when the alias is missing.

## A question to consider

Both senders supplied a name. One deliberately left the display name blank and the other never set an alias. How would you represent `alias` in each order, and what should appear on each label?
