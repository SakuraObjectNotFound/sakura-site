---
title: "dspy 3.5.0 · execution.prepare adds the named parameter options"
description: "Comparing the 3.4.1 and 3.5.0 Python distributions reveals a change to execution.prepare. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-10", "source": "https://pypi.org/project/dspy/3.5.0/#files", "publisher": "dspy · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 dspy 的 3.4.1 和 3.5.0 两份 Python 发行文件，execution.prepare 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `dspy.clients.execution.prepare` shows the following differences.

- New named parameters · `options`, `cache`, `rollout_id`
- Names found only in the earlier definition · `messages`, `kwargs`, `direct`
- New names without a default · `options`
- Names formerly required in the definition · `messages`, `kwargs`

## How to check the evidence

The comparison uses `dspy-3.4.1-py3-none-any.whl` and `dspy-3.5.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "dspy-3.4.1-py3-none-any.whl" "dspy.clients.execution.prepare"
python inspect_ai_wheel.py "dspy-3.5.0-py3-none-any.whl" "dspy.clients.execution.prepare"
```

[PyPI · 3.4.1 · 2026-10-12](https://pypi.org/project/dspy/3.4.1/#files) · [PyPI · 3.5.0 · 2026-11-10](https://pypi.org/project/dspy/3.5.0/#files)

## A regression exercise for the application

Keep an empty result and a two-page result as local fixtures. Capture item counts, ordering and the stop condition.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `options` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

When page two is empty, which signal tells the caller to stop?
