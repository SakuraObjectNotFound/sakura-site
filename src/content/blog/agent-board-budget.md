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

Put the two pieces of paper together. The first kilogram costs 12 yuan. Three more at 2 each add 6, giving exactly 18. One slip says “Add 5 for remote areas”. The other says “This address is remote.” Together they justify the final 18 + 5 = 23 yuan. Ask each contributor to cite the line they saw and record who revises a quote after reading it.

## Make the vote reproducible

Save this as `board_score.py` and run `python board_score.py` in its directory using Python 3. The four sets of quotes are already in `trials`. The script just counts votes. It makes no model calls. Each group has 1,200 output tokens available. Independent voters get 300 each. Board members split theirs into 80 for notes and 220 for a conclusion. Reading other people’s messages adds input tokens.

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

Compare `vote 1200 18 False` with `board 1200 23 True`. The independent vote picks 18 and the board picks 23. The last line, `tie 1200 None False`, is a two-all draw. `None` means no winner, so a person reviews it. These preset prices tell us little about which meeting format works better. Vary weights and addresses and include an incorrect surcharge in the messages before testing real quotes.

[Download the practice files](/downloads/java-ai-practice-20261220.zip) · `board_score.py`

## Reflection

Three votes for 18 yuan make a handsome majority. The five-yuan surcharge gets no vote at all. I’d put the delivery address beside the line on the rate card that explains when the fee applies, then see who changes their quote to 23.

## A question to consider

The first message on the board says the surcharge is waived this week. Where would you check before using that price?
