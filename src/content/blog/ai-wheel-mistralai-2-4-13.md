---
title: "mistralai 2.4.13 · Runs.list_runs adds the named parameter root_execution_id"
description: "Comparing the 2.4.12 and 2.4.13 Python distributions reveals a change to Runs.list_runs. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-19", "source": "https://pypi.org/project/mistralai/2.4.13/#files", "publisher": "mistralai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 mistralai 的 2.4.12 和 2.4.13 两份 Python 发行文件，Runs.list_runs 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `mistralai.client.runs.Runs.list_runs` shows the following differences.

- New named parameters · `root_execution_id`, `include_internal`

## How to check the evidence

The comparison uses `mistralai-2.4.12-py3-none-any.whl` and `mistralai-2.4.13-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mistralai-2.4.12-py3-none-any.whl" "mistralai.client.runs.Runs.list_runs"
python inspect_ai_wheel.py "mistralai-2.4.13-py3-none-any.whl" "mistralai.client.runs.Runs.list_runs"
```

[PyPI · 2.4.12 · 2026-06-17](https://pypi.org/project/mistralai/2.4.12/#files) · [PyPI · 2.4.13 · 2026-06-19](https://pypi.org/project/mistralai/2.4.13/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `root_execution_id` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?
