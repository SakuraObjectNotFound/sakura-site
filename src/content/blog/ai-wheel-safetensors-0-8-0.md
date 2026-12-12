---
title: "safetensors 0.8.0 · torch.load_model adds the named parameter backend"
description: "Comparing the 0.7.0 and 0.8.0 Python distributions reveals a change to torch.load_model. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-09", "source": "https://pypi.org/project/safetensors/0.8.0/#files", "publisher": "safetensors · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 safetensors 的 0.7.0 和 0.8.0 两份 Python 发行文件，torch.load_model 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `safetensors.torch.load_model` shows the following differences.

- New named parameters · `backend`

## How to check the evidence

The comparison uses `safetensors-0.7.0-cp38-abi3-win32.whl` and `safetensors-0.8.0-cp310-abi3-win_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "safetensors-0.7.0-cp38-abi3-win32.whl" "safetensors.torch.load_model"
python inspect_ai_wheel.py "safetensors-0.8.0-cp310-abi3-win_arm64.whl" "safetensors.torch.load_model"
```

[PyPI · 0.7.0 · 2025-11-19](https://pypi.org/project/safetensors/0.7.0/#files) · [PyPI · 0.8.0 · 2026-06-09](https://pypi.org/project/safetensors/0.8.0/#files)

## A regression exercise for the application

Keep a single-turn request and one with prior context. Compare the input fields, response structure and value read by the consumer.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `backend` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which additional data path does a multi-turn request exercise after the single-turn case passes?
