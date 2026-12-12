---
title: "langsmith 0.7.0 · Client.update_run adds the named parameter service_key"
description: "Comparing the 0.6.9 and 0.7.0 Python distributions reveals a change to Client.update_run. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-09", "source": "https://pypi.org/project/langsmith/0.7.0/#files", "publisher": "langsmith · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 langsmith 的 0.6.9 和 0.7.0 两份 Python 发行文件，Client.update_run 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `langsmith.client.Client.update_run` shows the following differences.

- New named parameters · `service_key`, `tenant_id`, `authorization`, `cookie`

## How to check the evidence

The comparison uses `langsmith-0.6.9-py3-none-any.whl` and `langsmith-0.7.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langsmith-0.6.9-py3-none-any.whl" "langsmith.client.Client.update_run"
python inspect_ai_wheel.py "langsmith-0.7.0-py3-none-any.whl" "langsmith.client.Client.update_run"
```

[PyPI · 0.6.9 · 2026-02-05](https://pypi.org/project/langsmith/0.6.9/#files) · [PyPI · 0.7.0 · 2026-02-09](https://pypi.org/project/langsmith/0.7.0/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `service_key` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?
