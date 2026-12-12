---
title: "timm 1.0.29 · loader.create_loader adds the named parameter input_size_choices"
description: "Comparing the 1.0.28 and 1.0.29 Python distributions reveals a change to loader.create_loader. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-28", "source": "https://pypi.org/project/timm/1.0.29/#files", "publisher": "timm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 timm 的 1.0.28 和 1.0.29 两份 Python 发行文件，loader.create_loader 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `timm.data.loader.create_loader` shows the following differences.

- New named parameters · `input_size_choices`, `batch_size_choices`, `batch_choice_weights`, `batch_choice_seed`, `batch_choice_schedule`, `batch_schedule_epochs`, `batch_schedule_spread`, `batch_schedule_random_mix`, `num_batches`

## How to check the evidence

The comparison uses `timm-1.0.28-py3-none-any.whl` and `timm-1.0.29-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "timm-1.0.28-py3-none-any.whl" "timm.data.loader.create_loader"
python inspect_ai_wheel.py "timm-1.0.29-py3-none-any.whl" "timm.data.loader.create_loader"
```

[PyPI · 1.0.28 · 2026-07-11](https://pypi.org/project/timm/1.0.28/#files) · [PyPI · 1.0.29 · 2026-08-28](https://pypi.org/project/timm/1.0.29/#files)

## A regression exercise for the application

Use a tiny file with an empty field. Keep the original bytes and parsed values, then write the record out and read it back.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `input_size_choices` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

At which step could an empty string, a missing field and an explicit null become indistinguishable?
