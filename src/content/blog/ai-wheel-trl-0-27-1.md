---
title: "trl 0.27.1 · GRPOTrainer.get_off_policy_mask adds the named parameter sampling_per_token_logps"
description: "Comparing the 0.27.0 and 0.27.1 Python distributions reveals a change to GRPOTrainer.get_off_policy_mask. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-24", "source": "https://pypi.org/project/trl/0.27.1/#files", "publisher": "trl · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 trl 的 0.27.0 和 0.27.1 两份 Python 发行文件，GRPOTrainer.get_off_policy_mask 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `trl.trainer.grpo_trainer.GRPOTrainer.get_off_policy_mask` shows the following differences.

- New named parameters · `sampling_per_token_logps`
- Names found only in the earlier definition · `old_per_token_logps`
- New names without a default · `sampling_per_token_logps`
- Names formerly required in the definition · `old_per_token_logps`

## How to check the evidence

The comparison uses `trl-0.27.0-py3-none-any.whl` and `trl-0.27.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "trl-0.27.0-py3-none-any.whl" "trl.trainer.grpo_trainer.GRPOTrainer.get_off_policy_mask"
python inspect_ai_wheel.py "trl-0.27.1-py3-none-any.whl" "trl.trainer.grpo_trainer.GRPOTrainer.get_off_policy_mask"
```

[PyPI · 0.27.0 · 2026-01-16](https://pypi.org/project/trl/0.27.0/#files) · [PyPI · 0.27.1 · 2026-01-24](https://pypi.org/project/trl/0.27.1/#files)

## A regression exercise for the application

Use two images of different sizes, each carrying a coloured mark. Keep dimensions, order and returned coordinates in one record.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `sampling_per_token_logps` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which mark would reveal a row-and-column swap most quickly?
