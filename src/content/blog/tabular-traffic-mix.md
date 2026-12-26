---
title: "Accuracy rose in every ticket category. Why did the overall score fall?"
description: "Reweight two weeks of tickets to separate a change in model quality from a change in traffic."
pubDate: "2026-12-21"
updatedDate: "2026-12-26"
firstPublished: "2026-12-21"
ai: {"kind":"lab"}
tags: ["Applied AI","Python","Evaluation","Data distribution"]
featured: false
draft: false
summaryZh: "用两周不同的工单比例重算准确率，分开观察模型变化和任务分布变化。"
---

Two tables arrive at a weekly review. One says the model improved in every category. The other shows overall accuracy dropping from 93.4% to 78.8% after deployment. A dashboard with room for one number could start quite an argument.

[IBM Research’s work on tabular models](https://huggingface.co/blog/ibm-research/rad-tfm) explores the relationship between training distributions and real tasks. We will look at a related deployment question using two fictional weeks of support tickets.

## Recover the counts

| Version | Easy tickets | Hard tickets | Total correct |
| --- | --- | --- | ---: |
| A | 864 of 900 | 70 of 100 | 934 |
| B | 196 of 200 | 592 of 800 | 788 |

Start with A in week one. Easy tickets score 864 ÷ 900 = 96% and hard tickets 70 ÷ 100 = 70%. B in week two achieves 98% and 74% respectively. But the hard cases went from one ticket in ten to eight in ten. What happens if we give both weeks an even mix?

Save as `traffic_mix.py` and run `python traffic_mix.py`.

```python
rates = {"A": (0.96, 0.70), "B": (0.98, 0.74)}
def score(model, easy_share):
    easy, hard = rates[model]
    return round(100 * (easy_share * easy + (1 - easy_share) * hard), 2)

for model, share in (("A", .9), ("B", .2)):
    print(model, score(model, share), score(model, .5))

for share in (0, .2, .5, .9, 1):
    assert score("B", share) > score("A", share)
```

## Give each model half hard tickets

The script prints `A 93.4 83.0` and `B 78.8 86.0`. The middle column uses the observed mix. The last weights both categories equally. A gets (96 + 70) ÷ 2 = 83 and B gets (98 + 74) ÷ 2 = 86. These are recalculated scores. We still need to run both models on the same tickets. A clean exit means the five final comparisons passed.

If next month’s expected easy share is 20%, add `print(score("A", .2), score("B", .2))` on a new line at the end of the file. Run it again to see `75.2 78.8`. With that mix, B leads by 3.6 percentage points.

Equal weights are a choice that makes both categories easy to see. Use forecast traffic for staffing. Keep 934 and 788 to describe the experience in each week. The actual tickets may also differ within categories. To isolate the effect of changing models, replay a common held-out set on both versions.

## Fix the categories early

Define difficulty before seeing the answers. A ticket might require a lookup across systems, for example. Calling every mistake a hard case lets the categories change whenever the model does.

[Download the practice files](/downloads/java-ai-practice-20261221.zip) · `traffic_mix.py`

## Reflection

We got 74% of the hard tickets right, up four percentage points. Maybe the rota clerk can give me half a day off. Out comes a pencil. Eight hundred minus 592 leaves 208 answers to redo. That was a very short holiday.

## A question to consider

Every wrong answer on a hard ticket takes ten extra minutes to fix. Give one person an eight-hour shift each week just for those repairs. When do they get to go home on time? How much work is left at the end of the other shift?
