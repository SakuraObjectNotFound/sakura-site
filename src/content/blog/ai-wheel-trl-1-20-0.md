---
title: "trl 1.20.0 · utils.compute_flops_per_token adds the named parameter model"
description: "Comparing the 1.19.0 and 1.20.0 Python distributions reveals a change to utils.compute_flops_per_token. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-09", "source": "https://pypi.org/project/trl/1.20.0/#files", "publisher": "trl · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 trl 的 1.19.0 和 1.20.0 两份 Python 发行文件，utils.compute_flops_per_token 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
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

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "trl-1.19.0-py3-none-any.whl" "trl.trainer.utils.compute_flops_per_token"
python inspect_ai_wheel.py "trl-1.20.0-py3-none-any.whl" "trl.trainer.utils.compute_flops_per_token"
```

[PyPI · 1.19.0 · 2026-11-25](https://pypi.org/project/trl/1.19.0/#files) · [PyPI · 1.20.0 · 2026-12-09](https://pypi.org/project/trl/1.20.0/#files)

## A regression check for your project

Find a call to `compute_flops_per_token` in your tests that worked with 1.19.0. Bind its arguments against the 1.20.0 signature. Record where `model` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would record whether the caller supplies `model` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `model`? What should happen if it reaches `compute_flops_per_token` without that value?
