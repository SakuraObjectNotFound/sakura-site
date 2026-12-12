---
title: "openai 3.66.0 · Images.edit adds the named parameter moderation"
description: "Comparing the 3.65.0 and 3.66.0 Python distributions reveals a change to Images.edit. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-07", "source": "https://pypi.org/project/openai/3.66.0/#files", "publisher": "openai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 openai 的 3.65.0 和 3.66.0 两份 Python 发行文件，Images.edit 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `openai.resources.images.Images.edit` shows the following differences.

- New named parameters · `moderation`

## How to check the evidence

The comparison uses `openai-3.65.0-py3-none-any.whl` and `openai-3.66.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openai-3.65.0-py3-none-any.whl" "openai.resources.images.Images.edit"
python inspect_ai_wheel.py "openai-3.66.0-py3-none-any.whl" "openai.resources.images.Images.edit"
```

[PyPI · 3.65.0 · 2026-12-05](https://pypi.org/project/openai/3.65.0/#files) · [PyPI · 3.66.0 · 2026-12-07](https://pypi.org/project/openai/3.66.0/#files)

## A regression exercise for the application

Use two images of different sizes, each carrying a coloured mark. Keep dimensions, order and returned coordinates in one record.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would record whether the caller supplies `moderation` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which mark would reveal a row-and-column swap most quickly?
