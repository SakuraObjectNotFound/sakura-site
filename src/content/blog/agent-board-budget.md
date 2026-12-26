---
title: "Give four agents a shipping quote and a shared budget"
description: "Try one agent, four independent votes and a shared message board on the same shipping problem. Inspect the errors that survive a majority vote."
pubDate: "2026-12-20"
updatedDate: "2026-12-26"
firstPublished: "2026-12-20"
ai: {"kind":"lab"}
tags: ["Applied AI","Multi-agent","Python","Evaluation"]
featured: false
draft: false
summaryZh: "同一笔预算分给单人、独立投票和共享留言板三组。用一次虚构的邮费核算检查信息传递和集体误判。"
---

A parcel weighs 4 kg. The first kilogram costs 12, each additional kilogram costs 2 and a remote destination adds 5. Three out of four assistants quote 18. Before accepting the vote, ask which rows of the tariff they saw.

In [Hugging Face’s first collaboration experiment](https://huggingface.co/blog/training-swarms), participants held different pieces of information. A [follow-up experiment](https://huggingface.co/blog/training-swarms-part-2) compared a solo agent, an independent vote and a communicating team under a common generation budget. Here is a classroom version with arithmetic you can check by hand.

## Make access to evidence part of the task

Run one round with full information. Each assistant sees the tariff, parcel weight and remote-area flag. In a second round, give the surcharge rule to one participant and the address flag to another. Save each round’s inputs. An independent participant may lack necessary evidence in the second round. That round tests how information travels.

Require a source for each board message, such as “Row 3 of the tariff adds 5 for remote destinations.” Ask for the final calculation on a separate line. Record who first mentioned the charge and who revised a quote after reading the message.

## Make the vote reproducible

The Python 3 fixture uses invented answers. The budget caps generated tokens. Each board participant gets 80 for a note and 220 for a conclusion. In a live run, also count the input tokens spent reading other people’s notes.

```python
from collections import Counter

def vote(answers):
    top = Counter(answers).most_common()
    if len(top) > 1 and top[0][1] == top[1][1]:
        return None
    return top[0][0]

expected = 12 + 3 * 2 + 5
trials = {
    "solo": ([23], 1200),
    "vote": ([18, 18, 23, 18], 4 * 300),
    "board": ([23, 23, 18, 23], 4 * (80 + 220)),
    "tie": ([23, 18, 18, 23], 4 * 300),
}
for name, (answers, budget) in trials.items():
    result = vote(answers)
    print(name, budget, result, result == expected)
```

The solo answer is 23. Independent voting selects 18. The board selects 23. The last row forces a tie and returns `None` for human inspection. These answers test the scorer. To compare actual systems, vary the weights and addresses and include irrelevant surcharges among the documents. Here 1,200 is the generation allowance per group. The board also requires participants to read each other’s messages. Include that input when comparing cost.

[Download the practice files](/downloads/java-ai-practice-20261220.zip) · `board_score.py`

## Reflection

I would inspect those three votes for 18 first. If all three cite the same incomplete tariff, adding more voters may produce more copies of the same quote. Asking one participant to locate the original surcharge rule tells me something about the value of the meeting.

## A question to consider

Suppose the first message invents a fee. How would you arrange an independent check before that message influences every vote?
