---
title: "llama-index-workflows 2.17.0 · decorators.step adds the named parameter skip_graph_checks"
description: "Comparing the 2.16.1 and 2.17.0 Python distributions reveals a change to decorators.step. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-17", "source": "https://pypi.org/project/llama-index-workflows/2.17.0/#files", "publisher": "llama-index-workflows · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 llama-index-workflows 的 2.16.1 和 2.17.0 两份 Python 发行文件，decorators.step 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.16.1 with 2.17.0

Compare the signature of `workflows.decorators.step` in 2.16.1 and 2.17.0. Start with the arguments your application passes by name.

- New named parameters · `skip_graph_checks`

## Inspect both wheels

The comparison uses `llama_index_workflows-2.16.1-py3-none-any.whl` and `llama_index_workflows-2.17.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "llama_index_workflows-2.16.1-py3-none-any.whl" "workflows.decorators.step"
python inspect_ai_wheel.py "llama_index_workflows-2.17.0-py3-none-any.whl" "workflows.decorators.step"
```

[PyPI · 2.16.1 · 2026-03-12](https://pypi.org/project/llama-index-workflows/2.16.1/#files) · [PyPI · 2.17.0 · 2026-03-17](https://pypi.org/project/llama-index-workflows/2.17.0/#files)

## A regression check for your project

Take a working 2.16.1 call to `step` and repeat it on 2.17.0 with the same arguments. Then pass `skip_graph_checks` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.17.0.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `skip_graph_checks` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `step` use when you omit `skip_graph_checks` in 2.17.0? Which observable result would you compare with 2.16.1?
