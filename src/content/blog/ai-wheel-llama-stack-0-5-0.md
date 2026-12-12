---
title: "llama-stack 0.5.0 · ScoringRouter.score_batch adds the named parameter request"
description: "Comparing the 0.4.4 and 0.5.0 Python distributions reveals a change to ScoringRouter.score_batch. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-05", "source": "https://pypi.org/project/llama-stack/0.5.0/#files", "publisher": "llama-stack · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 llama-stack 的 0.4.4 和 0.5.0 两份 Python 发行文件，ScoringRouter.score_batch 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `llama_stack.core.routers.eval_scoring.ScoringRouter.score_batch` shows the following differences.

- New named parameters · `request`
- Names found only in the earlier definition · `dataset_id`, `scoring_functions`, `save_results_dataset`
- New names without a default · `request`
- Names formerly required in the definition · `dataset_id`

## How to check the evidence

The comparison uses `llama_stack-0.4.4-py3-none-any.whl` and `llama_stack-0.5.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "llama_stack-0.4.4-py3-none-any.whl" "llama_stack.core.routers.eval_scoring.ScoringRouter.score_batch"
python inspect_ai_wheel.py "llama_stack-0.5.0-py3-none-any.whl" "llama_stack.core.routers.eval_scoring.ScoringRouter.score_batch"
```

[PyPI · 0.4.4 · 2026-01-30](https://pypi.org/project/llama-stack/0.4.4/#files) · [PyPI · 0.5.0 · 2026-02-05](https://pypi.org/project/llama-stack/0.5.0/#files)

## A regression exercise for the application

Fix a small batch and a seed. Save input order and the first output, then check the order before comparing repeated runs.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `request` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

How would you verify ordering when both versions receive the same records?
