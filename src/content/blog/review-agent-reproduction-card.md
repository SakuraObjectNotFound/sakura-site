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

Save both functions, the orders and the loop together in `review_case.py`. Run `python review_case.py`. The first two lines end in `True`. The final line reads `2 '' 'Lin' False`. With numbering starting at zero, 2 identifies the third order.

Pause at `or`. The expression on the left, `order.get("alias")`, fetched exactly the empty string the sender supplied. An empty string counts as false here, so Python evaluates the right side, `order["name"]`, and prints Lin on the label.

A useful ticket might read, “The order contains an empty alias. The proposed label displays the sender’s name. The contract requires a blank label here. The regression check is `assert proposed_label(orders[2]) == ""`.”

Try `return order.get("alias", order["name"])`. All three samples pass. This version assumes a name is always present. Python evaluates `order["name"]` to supply the fallback argument before `get` can check for an alias. Add `{"alias": "L"}`. The original returns `"L"` but the shorter version raises `KeyError`. If orders may omit the name, keep the original key-presence check.

[Download the practice files](/downloads/java-ai-practice-20261220.zip) · `review_case.py`

## Reflection

The alias L is standing right at the counter, but the code insists on calling up its understudy as well. This order has no name on file. That `KeyError` is a fine illustration of the difference between “didn’t need it” and “never went looking for it”.

## A question to consider

Suppose an order containing only `{"alias":""}` is valid, with no name on file. Of the original function and the two shorter versions, which one prints a blank label as required? At what point does each of the others look for the name?
