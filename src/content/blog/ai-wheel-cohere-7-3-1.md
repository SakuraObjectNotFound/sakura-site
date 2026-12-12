---
title: "cohere 7.3.1 · BaseClientWrapper.get_headers adds the named parameter include_token"
description: "Comparing the 7.3.0 and 7.3.1 Python distributions reveals a change to BaseClientWrapper.get_headers. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-04", "source": "https://pypi.org/project/cohere/7.3.1/#files", "publisher": "cohere · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 cohere 的 7.3.0 和 7.3.1 两份 Python 发行文件，BaseClientWrapper.get_headers 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `cohere.core.client_wrapper.BaseClientWrapper.get_headers` shows the following differences.

- New named parameters · `include_token`

## How to check the evidence

The comparison uses `cohere-7.3.0-py3-none-any.whl` and `cohere-7.3.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "cohere-7.3.0-py3-none-any.whl" "cohere.core.client_wrapper.BaseClientWrapper.get_headers"
python inspect_ai_wheel.py "cohere-7.3.1-py3-none-any.whl" "cohere.core.client_wrapper.BaseClientWrapper.get_headers"
```

[PyPI · 7.3.0 · 2026-10-21](https://pypi.org/project/cohere/7.3.0/#files) · [PyPI · 7.3.1 · 2026-11-04](https://pypi.org/project/cohere/7.3.1/#files)

## A regression exercise for the application

Keep an empty result and a two-page result as local fixtures. Capture item counts, ordering and the stop condition.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `include_token` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

When page two is empty, which signal tells the caller to stop?
