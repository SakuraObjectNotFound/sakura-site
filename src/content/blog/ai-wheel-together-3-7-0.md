---
title: "together 3.7.0 · ConfigsResource.list adds the named parameter channel"
description: "Comparing the 3.6.0 and 3.7.0 Python distributions reveals a change to ConfigsResource.list. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-11", "source": "https://pypi.org/project/together/3.7.0/#files", "publisher": "together · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 together 的 3.6.0 和 3.7.0 两份 Python 发行文件，ConfigsResource.list 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `together.resources.models.configs.ConfigsResource.list` shows the following differences.

- New named parameters · `channel`

## How to check the evidence

The comparison uses `together-3.6.0-py3-none-any.whl` and `together-3.7.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "together-3.6.0-py3-none-any.whl" "together.resources.models.configs.ConfigsResource.list"
python inspect_ai_wheel.py "together-3.7.0-py3-none-any.whl" "together.resources.models.configs.ConfigsResource.list"
```

[PyPI · 3.6.0 · 2026-12-01](https://pypi.org/project/together/3.6.0/#files) · [PyPI · 3.7.0 · 2026-12-11](https://pypi.org/project/together/3.7.0/#files)

## A regression exercise for the application

Keep a single-turn request and one with prior context. Compare the input fields, response structure and value read by the consumer.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would record whether the caller supplies `channel` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which additional data path does a multi-turn request exercise after the single-turn case passes?
