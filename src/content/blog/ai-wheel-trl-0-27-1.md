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
updatedDate: 2026-12-12
---

## Comparing 0.27.0 with 0.27.1

Compare the signature of `trl.trainer.grpo_trainer.GRPOTrainer.get_off_policy_mask` in 0.27.0 and 0.27.1. Start with the arguments your application passes by name.

- New named parameters · `sampling_per_token_logps`
- Names found only in the earlier definition · `old_per_token_logps`
- New names without a default · `sampling_per_token_logps`
- Names formerly required in the definition · `old_per_token_logps`

## Inspect both wheels

The comparison uses `trl-0.27.0-py3-none-any.whl` and `trl-0.27.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "trl-0.27.0-py3-none-any.whl" "trl.trainer.grpo_trainer.GRPOTrainer.get_off_policy_mask"
python inspect_ai_wheel.py "trl-0.27.1-py3-none-any.whl" "trl.trainer.grpo_trainer.GRPOTrainer.get_off_policy_mask"
```

[PyPI · 0.27.0 · 2026-01-16](https://pypi.org/project/trl/0.27.0/#files) · [PyPI · 0.27.1 · 2026-01-24](https://pypi.org/project/trl/0.27.1/#files)

## A regression check for your project

Find a call to `get_off_policy_mask` in your tests that worked with 0.27.0. Bind its arguments against the 0.27.1 signature. Record where `sampling_per_token_logps` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-01/)

## Reflections

`trl.trainer.grpo_trainer.GRPOTrainer.get_off_policy_mask` requires `sampling_per_token_logps` in 0.27.1. The name `old_per_token_logps` from 0.27.0 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `trl.trainer.grpo_trainer.GRPOTrainer.get_off_policy_mask`? What test would tell you whether it still controls `sampling_per_token_logps` after the move from 0.27.0 to 0.27.1?
