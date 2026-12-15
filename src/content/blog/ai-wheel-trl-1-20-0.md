---
title: "trl 1.20.0 · utils.compute_flops_per_token adds the named parameter model"
description: "Compare utils.compute_flops_per_token in trl 1.19.0 and 1.20.0. The newer signature names model explicitly. A quick code review puzzle. Which entry just got a name tag?"
pubDate: 2026-12-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-09", "source": "https://pypi.org/project/trl/1.20.0/#files", "publisher": "trl · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "从 trl 1.19.0 升到 1.20.0，model 出现在 utils.compute_flops_per_token 的显式形参里。代码评审里的一道眼力题，哪一项刚有了名牌？"
updatedDate: 2026-12-12
---

## Comparing 1.19.0 with 1.20.0

Compare the signature of `trl.trainer.utils.compute_flops_per_token` in 1.19.0 and 1.20.0. Start with the arguments your application passes by name.

- New named parameters · `model`
- Names found only in the earlier definition · `config`
- New names without a default · `model`
- Names formerly required in the definition · `config`

## Inspect both wheels

The comparison uses `trl-1.19.0-py3-none-any.whl` and `trl-1.20.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "trl-1.19.0-py3-none-any.whl" "trl.trainer.utils.compute_flops_per_token"
python inspect_ai_wheel.py "trl-1.20.0-py3-none-any.whl" "trl.trainer.utils.compute_flops_per_token"
```

[PyPI · 1.19.0 · 2026-11-25](https://pypi.org/project/trl/1.19.0/#files) · [PyPI · 1.20.0 · 2026-12-09](https://pypi.org/project/trl/1.20.0/#files)

## A regression check for your project

Find a call to `compute_flops_per_token` in your tests that worked with 1.19.0. Bind its arguments against the 1.20.0 signature. Record where `model` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-12/)

## Reflections

`trl.trainer.utils.compute_flops_per_token` requires `model` in 1.20.0. The name `config` from 1.19.0 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `trl.trainer.utils.compute_flops_per_token`? What test would tell you whether it still controls `model` after the move from 1.19.0 to 1.20.0?
