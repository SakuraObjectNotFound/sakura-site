---
title: "deepeval 4.1.10 · EvaluationDataset.add_goldens_from_json_file adds the named parameter persona_key_name"
description: "Comparing the 4.1.9 and 4.1.10 Python distributions reveals a change to EvaluationDataset.add_goldens_from_json_file. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-21", "source": "https://pypi.org/project/deepeval/4.1.10/#files", "publisher": "deepeval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 deepeval 的 4.1.9 和 4.1.10 两份 Python 发行文件，EvaluationDataset.add_goldens_from_json_file 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `deepeval.dataset.dataset.EvaluationDataset.add_goldens_from_json_file` shows the following differences.

- New named parameters · `persona_key_name`

## How to check the evidence

The comparison uses `deepeval-4.1.9-py3-none-any.whl` and `deepeval-4.1.10-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "deepeval-4.1.9-py3-none-any.whl" "deepeval.dataset.dataset.EvaluationDataset.add_goldens_from_json_file"
python inspect_ai_wheel.py "deepeval-4.1.10-py3-none-any.whl" "deepeval.dataset.dataset.EvaluationDataset.add_goldens_from_json_file"
```

[PyPI · 4.1.9 · 2026-08-20](https://pypi.org/project/deepeval/4.1.9/#files) · [PyPI · 4.1.10 · 2026-08-21](https://pypi.org/project/deepeval/4.1.10/#files)

## A regression exercise for the application

Use a tiny file with an empty field. Keep the original bytes and parsed values, then write the record out and read it back.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `persona_key_name` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

At which step could an empty string, a missing field and an explicit null become indistinguishable?
