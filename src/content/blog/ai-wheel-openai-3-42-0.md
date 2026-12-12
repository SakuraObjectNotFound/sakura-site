---
title: "openai 3.42.0 · Responses.parse adds the named parameter parse_as"
description: "Comparing the 3.41.0 and 3.42.0 Python distributions reveals a change to Responses.parse. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-31", "source": "https://pypi.org/project/openai/3.42.0/#files", "publisher": "openai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 openai 的 3.41.0 和 3.42.0 两份 Python 发行文件，Responses.parse 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `openai.resources.responses.responses.Responses.parse` shows the following differences.

- New named parameters · `parse_as`

## How to check the evidence

The comparison uses `openai-3.41.0-py3-none-any.whl` and `openai-3.42.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openai-3.41.0-py3-none-any.whl" "openai.resources.responses.responses.Responses.parse"
python inspect_ai_wheel.py "openai-3.42.0-py3-none-any.whl" "openai.resources.responses.responses.Responses.parse"
```

[PyPI · 3.41.0 · 2026-10-28](https://pypi.org/project/openai/3.41.0/#files) · [PyPI · 3.42.0 · 2026-10-31](https://pypi.org/project/openai/3.42.0/#files)

## A regression exercise for the application

Keep a single-turn request and one with prior context. Compare the input fields, response structure and value read by the consumer.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `parse_as` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which additional data path does a multi-turn request exercise after the single-turn case passes?
