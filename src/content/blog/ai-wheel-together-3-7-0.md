---
title: "together 3.7.0 · ConfigsResource.list adds the named parameter channel"
description: "Comparing the 3.6.0 and 3.7.0 Python distributions reveals a change to ConfigsResource.list. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-11", "source": "https://pypi.org/project/together/3.7.0/#files", "publisher": "together · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 together 的 3.6.0 和 3.7.0 两份 Python 发行文件，ConfigsResource.list 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.6.0 with 3.7.0

Compare the signature of `together.resources.models.configs.ConfigsResource.list` in 3.6.0 and 3.7.0. Start with the arguments your application passes by name.

- New named parameters · `channel`

## Inspect both wheels

The comparison uses `together-3.6.0-py3-none-any.whl` and `together-3.7.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "together-3.6.0-py3-none-any.whl" "together.resources.models.configs.ConfigsResource.list"
python inspect_ai_wheel.py "together-3.7.0-py3-none-any.whl" "together.resources.models.configs.ConfigsResource.list"
```

[PyPI · 3.6.0 · 2026-12-01](https://pypi.org/project/together/3.6.0/#files) · [PyPI · 3.7.0 · 2026-12-11](https://pypi.org/project/together/3.7.0/#files)

## A regression check for your project

Take a working 3.6.0 call to `list` and repeat it on 3.7.0 with the same arguments. Then pass `channel` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.7.0.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would record whether the caller supplies `channel` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `list` use when you omit `channel` in 3.7.0? Which observable result would you compare with 3.6.0?
