---
title: "langsmith 0.8.0 · Client.pull_prompt adds the named parameter dangerously_pull_public_prompt"
description: "Comparing the 0.7.38 and 0.8.0 Python distributions reveals a change to Client.pull_prompt. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-30", "source": "https://pypi.org/project/langsmith/0.8.0/#files", "publisher": "langsmith · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 langsmith 的 0.7.38 和 0.8.0 两份 Python 发行文件，Client.pull_prompt 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `langsmith.client.Client.pull_prompt` shows the following differences.

- New named parameters · `dangerously_pull_public_prompt`

## How to check the evidence

The comparison uses `langsmith-0.7.38-py3-none-any.whl` and `langsmith-0.8.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langsmith-0.7.38-py3-none-any.whl" "langsmith.client.Client.pull_prompt"
python inspect_ai_wheel.py "langsmith-0.8.0-py3-none-any.whl" "langsmith.client.Client.pull_prompt"
```

[PyPI · 0.7.38 · 2026-04-29](https://pypi.org/project/langsmith/0.7.38/#files) · [PyPI · 0.8.0 · 2026-04-30](https://pypi.org/project/langsmith/0.8.0/#files)

## A regression exercise for the application

Keep a single-turn request and one with prior context. Compare the input fields, response structure and value read by the consumer.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `dangerously_pull_public_prompt` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which additional data path does a multi-turn request exercise after the single-turn case passes?
