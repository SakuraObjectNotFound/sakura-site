---
title: "A coding agent writes fewer tokens per success. Why does each fix cost more?"
description: "Add failed attempts back to a coding trial and compare successful runs, total output and the break-even point."
pubDate: "2026-12-21"
updatedDate: "2026-12-26"
firstPublished: "2026-12-21"
ai: {"kind":"lab"}
tags: ["Applied AI","Python","Coding agents","Evaluation"]
featured: false
draft: false
summaryZh: "给两组代码修复实验补上失败尝试的输出，算清三个分母和打平条件。"
---

Two assistants receive the same four tickets. A averages 800 output tokens on successful runs. B uses 500. Which figure belongs in a budget for delivering fixes that pass the tests?

[The harness adapter introduction](https://huggingface.co/blog/harness-adapters-at-scale) and [the Qwen4 follow-up](https://huggingface.co/blog/qwen4-harness-adapters) discuss generated output alongside task outcomes. The four tickets here are invented. We count output tokens, leaving prices, input caching and machine time for a real deployment.

## Separate the outcome from the bill

| Ticket | A | B |
| --- | --- | --- |
| 1 | Pass, 800 | Pass, 500 |
| 2 | Pass, 800 | Pass, 500 |
| 3 | Pass, 800 | Fail, 800 |
| 4 | Fail, 600 | Fail, 800 |

Save as `cost_per_fix.py` and run `python cost_per_fix.py`. Each pair records the pass flag and all output charged to the ticket.

```python
runs = {
    "A": [(1, 800), (1, 800), (1, 800), (0, 600)],
    "B": [(1, 500), (1, 500), (0, 800), (0, 800)],
}
for name, rows in runs.items():
    solved = sum(ok for ok, _ in rows)
    total = sum(tokens for _, tokens in rows)
    winners = sum(tokens for ok, tokens in rows if ok)
    print(name, solved, total,
          winners / solved if solved else None,
          total / solved if solved else None)
print("B at break-even", 2 * 1000 - 1000)
```

Read the second line, `B 2 2600 500.0 1300.0`. B delivers two fixes and generates 2,600 tokens in total. The 500 averages successful tickets alone. The 1,300 spreads the whole batch over those two fixes. For A, the last column is 3,000 divided by three, or 1,000. B generates less across the batch and delivers one fewer fix. Looking solely at successful runs loses the 1,600 spent on its other two tickets. The ranking flips. On successful tickets alone, B uses 37.5% fewer output tokens. Including failed attempts, B uses 30% more per delivered fix.

## Find the break-even point

The last line, `B at break-even 1000`, gives the combined allowance for both failures. Keep B’s two successes fixed. Matching 1,000 per fix allows 2,000 in total. The successes already use 1,000. That leaves 1,000 for both failures together, a reduction of 600.

Another option is to raise the pass rate. Three fixes for the same 2,600 would cost about 866.7 each. Fix the acceptance rules and retry allowance per ticket. Add retries to the original ticket and count a success once. If every ticket fails, report zero successes and leave cost per delivery undefined.

[Download the practice files](/downloads/java-ai-practice-20261221.zip) · `cost_per_fix.py`

## Reflection

Five hundred tokens per successful ticket makes B look wonderfully thrifty. Someone still has to pay for the 1,600 tokens spent on its two failures. I would leave both rows in the budget and put the resulting 1,300 per delivery right beside that attractive 500.

## A question to consider

One of the four tickets absolutely has to be fixed today. Beyond the two averages, what would you like to know about that particular ticket?
