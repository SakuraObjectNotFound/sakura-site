---
title: "openai 2.24.0 · Responses.compact adds the named parameter prompt_cache_key"
description: "Comparing the 2.23.0 and 2.24.0 Python distributions reveals a change to Responses.compact. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-24", "source": "https://pypi.org/project/openai/2.24.0/#files", "publisher": "openai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 openai 的 2.23.0 和 2.24.0 两份 Python 发行文件，Responses.compact 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.23.0 with 2.24.0

Compare the signature of `openai.resources.responses.responses.Responses.compact` in 2.23.0 and 2.24.0. Start with the arguments your application passes by name.

- New named parameters · `prompt_cache_key`

## Inspect both wheels

The comparison uses `openai-2.23.0-py3-none-any.whl` and `openai-2.24.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openai-2.23.0-py3-none-any.whl" "openai.resources.responses.responses.Responses.compact"
python inspect_ai_wheel.py "openai-2.24.0-py3-none-any.whl" "openai.resources.responses.responses.Responses.compact"
```

[PyPI · 2.23.0 · 2026-02-24](https://pypi.org/project/openai/2.23.0/#files) · [PyPI · 2.24.0 · 2026-02-24](https://pypi.org/project/openai/2.24.0/#files)

## A regression check for your project

Take a working 2.23.0 call to `compact` and repeat it on 2.24.0 with the same arguments. Then pass `prompt_cache_key` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.24.0.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `prompt_cache_key` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `compact` use when you omit `prompt_cache_key` in 2.24.0? Which observable result would you compare with 2.23.0?
