---
title: "How many output tokens per fix, 500 or 1,300?"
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

Two teams of assistants each get the same four tickets. Generated text is counted in pieces called output tokens. Looking only at fixed tickets, A averages 800 tokens per fix and B just 500. In tomorrow’s budget for tested repairs, where do the failed tickets go?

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

The second line reads `B 2 2600 500.0 1300.0`. B delivers two repairs and uses 2,600 output tokens. Both figures at the end divide by two.

- Count the two successful tickets and you get (500 + 500) ÷ 2 = 500.
- Read the whole bill and you get (500 + 500 + 800 + 800) ÷ 2 = 1,300.

A delivers three repairs for 3,000 tokens, or 1,000 apiece across the batch. On successful tickets alone, B uses (800 − 500) ÷ 800 = 37.5% fewer tokens than A. Include the failures and B uses (1,300 − 1,000) ÷ 1,000 = 30% more per delivered repair.

## Find the break-even point

The last line, `B at break-even 1000`, gives the combined allowance for both failures. Keep B’s two successes fixed. Matching 1,000 per fix allows 2,000 in total. The successes already use 1,000. That leaves 1,000 for both failures together, a reduction of 600.

Another option is to raise the pass rate. Three fixes for the same 2,600 would cost about 866.7 each. Fix the acceptance rules and retry allowance per ticket. Add retries to the original ticket and count a success once. If every ticket fails, report zero successes and leave cost per delivery undefined.

[Download the practice files](/downloads/java-ai-practice-20261221.zip) · `cost_per_fix.py`

## Reflection

B averaged 500 output tokens on the two fixes it delivered. Sounds economical. The other two tickets kept it busy to the tune of another 1,600 tokens. If only I could roll back the budget along with the failed fixes.

## A question to consider

Give B one more attempt at ticket 3 and assume it passes. All 2,600 output tokens from the original batch still count. How many can B spend on this attempt and still match A’s average per delivered fix?
