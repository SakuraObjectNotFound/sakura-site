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

A 4 kg parcel is going to an address marked as remote. The first kilogram costs 12 yuan, each additional kilogram costs 2 yuan and remote destinations carry a 5-yuan surcharge. Three out of four assistants quote 18. Before accepting the vote, ask which rows of the tariff they saw.

In [Hugging Face’s first collaboration experiment](https://huggingface.co/blog/training-swarms), participants held different pieces of information. A [follow-up experiment](https://huggingface.co/blog/training-swarms-part-2) compared a solo agent, an independent vote and a communicating team under a common generation budget. Here is a classroom version with arithmetic you can check by hand.

## Make access to evidence part of the task

Run one round with full information. Each assistant sees the tariff, parcel weight and remote-area flag. In a second round, give the surcharge rule to one participant and the address flag to another. Save each round’s inputs. An independent participant may lack necessary evidence in the second round. That round tests how information travels.

Require a source for each board message, such as “Row 3 of the tariff adds 5 for remote destinations.” Ask for the final calculation on a separate line. Record who first mentioned the charge and who revised a quote after reading the message.

## Make the vote reproducible

Save the code as `board_score.py` and run `python board_score.py` from that folder with Python 3. The four sets of quotes are already in `trials`. The script counts votes locally. It makes no model calls. Each board participant gets 80 tokens for a note and 220 for a conclusion.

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

Compare `vote 1200 18 False` with `board 1200 23 True`. Given the same generation budget, the independent vote selects 18 and the board picks the correct quote of 23. In `tie 1200 None False` each quote has two votes. `None` means there is no winner and a person needs to review the case. These answers test the scorer. To compare actual systems, vary the weights and addresses and include irrelevant surcharges among the documents. Here 1,200 is the generation allowance per group. The board also requires participants to read each other’s messages. Include that input when comparing cost.

[Download the practice files](/downloads/java-ai-practice-20261220.zip) · `board_score.py`

## Reflection

Three votes for 18 yuan make a handsome majority. The five-yuan surcharge gets no vote at all. I’d put the delivery address beside the line on the rate card that explains when the fee applies, then see who changes their quote to 23.

## A question to consider

The first message on the board says the surcharge is waived this week. Where would you check before using that price?
