---
title: "langsmith 0.15.1 · Client.evaluate adds the named parameter upload_runs"
description: "Comparing the 0.15.0 and 0.15.1 Python distributions reveals a change to Client.evaluate. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-20", "source": "https://pypi.org/project/langsmith/0.15.1/#files", "publisher": "langsmith · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 langsmith 的 0.15.0 和 0.15.1 两份 Python 发行文件，Client.evaluate 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `langsmith.client.Client.evaluate` shows the following differences.

- New named parameters · `upload_runs`
- Names found only in the earlier definition · `upload_results`

## How to check the evidence

The comparison uses `langsmith-0.15.0-py3-none-any.whl` and `langsmith-0.15.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langsmith-0.15.0-py3-none-any.whl" "langsmith.client.Client.evaluate"
python inspect_ai_wheel.py "langsmith-0.15.1-py3-none-any.whl" "langsmith.client.Client.evaluate"
```

[PyPI · 0.15.0 · 2026-11-17](https://pypi.org/project/langsmith/0.15.0/#files) · [PyPI · 0.15.1 · 2026-11-20](https://pypi.org/project/langsmith/0.15.1/#files)

## A regression exercise for the application

Fix one expected result and one known miss. Keep each record ID, score and denominator before comparing the aggregate.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `upload_runs` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Could the two records have exchanged scores while leaving the total unchanged?
