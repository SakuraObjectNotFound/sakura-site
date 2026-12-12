---
title: "unsloth-zoo 2026.5.5 · utils.save_pretrained_merged adds the named parameter repo_id"
description: "Comparing the 2026.5.4 and 2026.5.5 Python distributions reveals a change to utils.save_pretrained_merged. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-31", "source": "https://pypi.org/project/unsloth-zoo/2026.5.5/#files", "publisher": "unsloth-zoo · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 unsloth-zoo 的 2026.5.4 和 2026.5.5 两份 Python 发行文件，utils.save_pretrained_merged 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `unsloth_zoo.mlx.utils.save_pretrained_merged` shows the following differences.

- New named parameters · `repo_id`, `commit_message`, `commit_description`, `create_pr`, `revision`

## How to check the evidence

The comparison uses `unsloth_zoo-2026.5.4-py3-none-any.whl` and `unsloth_zoo-2026.5.5-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "unsloth_zoo-2026.5.4-py3-none-any.whl" "unsloth_zoo.mlx.utils.save_pretrained_merged"
python inspect_ai_wheel.py "unsloth_zoo-2026.5.5-py3-none-any.whl" "unsloth_zoo.mlx.utils.save_pretrained_merged"
```

[PyPI · 2026.5.4 · 2026-05-22](https://pypi.org/project/unsloth-zoo/2026.5.4/#files) · [PyPI · 2026.5.5 · 2026-05-31](https://pypi.org/project/unsloth-zoo/2026.5.5/#files)

## A regression exercise for the application

Fix a small batch and a seed. Save input order and the first output, then check the order before comparing repeated runs.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would record whether the caller supplies `repo_id` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

How would you verify ordering when both versions receive the same records?
