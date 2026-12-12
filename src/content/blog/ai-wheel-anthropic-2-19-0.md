---
title: "anthropic 2.19.0 · Sessions.create adds the named parameter async_tools"
description: "Comparing the 2.18.0 and 2.19.0 Python distributions reveals a change to Sessions.create. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-09", "source": "https://pypi.org/project/anthropic/2.19.0/#files", "publisher": "anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 anthropic 的 2.18.0 和 2.19.0 两份 Python 发行文件，Sessions.create 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.18.0 with 2.19.0

Compare the signature of `anthropic.resources.beta.sessions.sessions.Sessions.create` in 2.18.0 and 2.19.0. Start with the arguments your application passes by name.

- New named parameters · `async_tools`

## Inspect both wheels

The comparison uses `anthropic-2.18.0-py3-none-any.whl` and `anthropic-2.19.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "anthropic-2.18.0-py3-none-any.whl" "anthropic.resources.beta.sessions.sessions.Sessions.create"
python inspect_ai_wheel.py "anthropic-2.19.0-py3-none-any.whl" "anthropic.resources.beta.sessions.sessions.Sessions.create"
```

[PyPI · 2.18.0 · 2026-12-07](https://pypi.org/project/anthropic/2.18.0/#files) · [PyPI · 2.19.0 · 2026-12-09](https://pypi.org/project/anthropic/2.19.0/#files)

## A regression check for your project

Take a working 2.18.0 call to `create` and repeat it on 2.19.0 with the same arguments. Then pass `async_tools` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.19.0.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would record whether the caller supplies `async_tools` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `create` use when you omit `async_tools` in 2.19.0? Which observable result would you compare with 2.18.0?
