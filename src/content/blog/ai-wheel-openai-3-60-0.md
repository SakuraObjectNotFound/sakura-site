---
title: "openai 3.60.0 · Responses.compact adds the named parameter safety_identifier"
description: "Comparing the 3.59.0 and 3.60.0 Python distributions reveals a change to Responses.compact. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-26", "source": "https://pypi.org/project/openai/3.60.0/#files", "publisher": "openai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 openai 的 3.59.0 和 3.60.0 两份 Python 发行文件，Responses.compact 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `openai.resources.responses.responses.Responses.compact` shows the following differences.

- New named parameters · `safety_identifier`

## How to check the evidence

The comparison uses `openai-3.59.0-py3-none-any.whl` and `openai-3.60.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openai-3.59.0-py3-none-any.whl" "openai.resources.responses.responses.Responses.compact"
python inspect_ai_wheel.py "openai-3.60.0-py3-none-any.whl" "openai.resources.responses.responses.Responses.compact"
```

[PyPI · 3.59.0 · 2026-11-24](https://pypi.org/project/openai/3.59.0/#files) · [PyPI · 3.60.0 · 2026-11-26](https://pypi.org/project/openai/3.60.0/#files)

## A regression exercise for the application

Keep a single-turn request and one with prior context. Compare the input fields, response structure and value read by the consumer.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `safety_identifier` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which additional data path does a multi-turn request exercise after the single-turn case passes?
