---
title: "peft 0.22.0 · lorafa.create_lorafa_optimizer drops the named parameter r"
description: "Comparing the 0.21.3 and 0.22.0 Python distributions reveals a change to lorafa.create_lorafa_optimizer. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-19", "source": "https://pypi.org/project/peft/0.22.0/#files", "publisher": "peft · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 peft 的 0.21.3 和 0.22.0 两份 Python 发行文件，lorafa.create_lorafa_optimizer 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `peft.optimizers.lorafa.create_lorafa_optimizer` shows the following differences.

- Names found only in the earlier definition · `r`, `lora_alpha`, `lr`, `weight_decay`, `use_rslora`
- Names formerly required in the definition · `r`, `lora_alpha`, `lr`

## How to check the evidence

The comparison uses `peft-0.21.3-py3-none-any.whl` and `peft-0.22.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "peft-0.21.3-py3-none-any.whl" "peft.optimizers.lorafa.create_lorafa_optimizer"
python inspect_ai_wheel.py "peft-0.22.0-py3-none-any.whl" "peft.optimizers.lorafa.create_lorafa_optimizer"
```

[PyPI · 0.21.3 · 2026-11-13](https://pypi.org/project/peft/0.21.3/#files) · [PyPI · 0.22.0 · 2026-11-19](https://pypi.org/project/peft/0.22.0/#files)

## A regression exercise for the application

Fix a small batch and a seed. Save input order and the first output, then check the order before comparing repeated runs.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `r` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

How would you verify ordering when both versions receive the same records?
