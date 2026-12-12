---
title: "llama-index-workflows 2.13.0 · resource.ResourceConfig adds the named parameter label"
description: "Comparing the 2.12.2 and 2.13.0 Python distributions reveals a change to resource.ResourceConfig. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-23", "source": "https://pypi.org/project/llama-index-workflows/2.13.0/#files", "publisher": "llama-index-workflows · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 llama-index-workflows 的 2.12.2 和 2.13.0 两份 Python 发行文件，resource.ResourceConfig 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.12.2 with 2.13.0

Compare the signature of `workflows.resource.ResourceConfig` in 2.12.2 and 2.13.0. Start with the arguments your application passes by name.

- New named parameters · `label`, `description`

## Inspect both wheels

The comparison uses `llama_index_workflows-2.12.2-py3-none-any.whl` and `llama_index_workflows-2.13.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "llama_index_workflows-2.12.2-py3-none-any.whl" "workflows.resource.ResourceConfig"
python inspect_ai_wheel.py "llama_index_workflows-2.13.0-py3-none-any.whl" "workflows.resource.ResourceConfig"
```

[PyPI · 2.12.2 · 2026-01-15](https://pypi.org/project/llama-index-workflows/2.12.2/#files) · [PyPI · 2.13.0 · 2026-01-23](https://pypi.org/project/llama-index-workflows/2.13.0/#files)

## A regression check for your project

Take a working 2.12.2 call to `ResourceConfig` and repeat it on 2.13.0 with the same arguments. Then pass `label` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.13.0.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `label` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `ResourceConfig` use when you omit `label` in 2.13.0? Which observable result would you compare with 2.12.2?
