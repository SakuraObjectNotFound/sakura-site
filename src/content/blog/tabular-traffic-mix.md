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

Easy accuracy rises from 96% to 98%. Hard accuracy rises from 70% to 74%. Hard tickets account for four fifths of the second week. The observed rates within both groups rose as the mix got harder. Replay the same tickets to separate a model change from differences between weeks.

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

Look for `A 93.4 83.0` and `B 78.8 86.0`. The middle column uses that week’s traffic. The last gives each category a 50% share. If the script exits normally, all five comparisons at the end passed.

If next month’s expected easy share is 20%, add `print(score("A", .2), score("B", .2))` on a new line at the end of the file. Run it again to see `75.2 78.8`. With that mix, B leads by 3.6 percentage points.

Equal weights are a choice that makes both categories easy to see. Use forecast traffic for staffing. Keep 934 and 788 to describe the experience in each week. The actual tickets may also differ within categories. To isolate the effect of changing models, replay a common held-out set on both versions.

## Fix the categories early

Define difficulty before seeing the answers. A ticket might require a lookup across systems, for example. Calling every mistake a hard case lets the categories change whenever the model does.

[Download the practice files](/downloads/java-ai-practice-20261221.zip) · `traffic_mix.py`

## Reflection

Both groups improved and the combined score still fell from 93.4% to 78.8%. I’d put one more figure beside each week’s score. One ticket in ten was difficult in week one. In week two it was eight in ten. I’d give the staffing team the actual error counts and use the same mix of cases to compare the two versions.

## A question to consider

Each mistake on a difficult ticket takes an extra ten minutes to fix on average. What would you add to the daily report to work out how many hours that rework took over the week?
