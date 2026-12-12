---
title: "zai-sdk 0.2.3 · Completions.create adds the named parameter reasoning_effort"
description: "Comparing the 0.2.2 and 0.2.3 Python distributions reveals a change to Completions.create. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-16", "source": "https://pypi.org/project/zai-sdk/0.2.3/#files", "publisher": "zai-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 zai-sdk 的 0.2.2 和 0.2.3 两份 Python 发行文件，Completions.create 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `zai.api_resource.chat.completions.Completions.create` shows the following differences.

- New named parameters · `reasoning_effort`

## How to check the evidence

The comparison uses `zai_sdk-0.2.2-py3-none-any.whl` and `zai_sdk-0.2.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "zai_sdk-0.2.2-py3-none-any.whl" "zai.api_resource.chat.completions.Completions.create"
python inspect_ai_wheel.py "zai_sdk-0.2.3-py3-none-any.whl" "zai.api_resource.chat.completions.Completions.create"
```

[PyPI · 0.2.2 · 2026-02-02](https://pypi.org/project/zai-sdk/0.2.2/#files) · [PyPI · 0.2.3 · 2026-06-16](https://pypi.org/project/zai-sdk/0.2.3/#files)

## A regression exercise for the application

Keep a single-turn request and one with prior context. Compare the input fields, response structure and value read by the consumer.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `reasoning_effort` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which additional data path does a multi-turn request exercise after the single-turn case passes?
