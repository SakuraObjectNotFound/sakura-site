---
title: "deepeval 3.9.5 · Prompt.create_polling_task adds the named parameter branch"
description: "Comparing the 3.9.4 and 3.9.5 Python distributions reveals a change to Prompt.create_polling_task. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-31", "source": "https://pypi.org/project/deepeval/3.9.5/#files", "publisher": "deepeval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 deepeval 的 3.9.4 和 3.9.5 两份 Python 发行文件，Prompt.create_polling_task 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `deepeval.prompt.prompt.Prompt.create_polling_task` shows the following differences.

- New named parameters · `branch`
- New names without a default · `branch`

## How to check the evidence

The comparison uses `deepeval-3.9.4-py3-none-any.whl` and `deepeval-3.9.5-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "deepeval-3.9.4-py3-none-any.whl" "deepeval.prompt.prompt.Prompt.create_polling_task"
python inspect_ai_wheel.py "deepeval-3.9.5-py3-none-any.whl" "deepeval.prompt.prompt.Prompt.create_polling_task"
```

[PyPI · 3.9.4 · 2026-03-30](https://pypi.org/project/deepeval/3.9.4/#files) · [PyPI · 3.9.5 · 2026-03-31](https://pypi.org/project/deepeval/3.9.5/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `branch` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?
