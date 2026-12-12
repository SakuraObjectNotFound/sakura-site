---
title: "dashscope 2.0.3 · sdk.create_agent adds the named parameter oneshot"
description: "Comparing the 2.0.2 and 2.0.3 Python distributions reveals a change to sdk.create_agent. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-30", "source": "https://pypi.org/project/dashscope/2.0.3/#files", "publisher": "dashscope · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 dashscope 的 2.0.2 和 2.0.3 两份 Python 发行文件，sdk.create_agent 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.0.2 with 2.0.3

Compare the signature of `dashscope.acli.sdk.create_agent` in 2.0.2 and 2.0.3. Start with the arguments your application passes by name.

- New named parameters · `oneshot`

## Inspect both wheels

The comparison uses `dashscope-2.0.2-py3-none-any.whl` and `dashscope-2.0.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "dashscope-2.0.2-py3-none-any.whl" "dashscope.acli.sdk.create_agent"
python inspect_ai_wheel.py "dashscope-2.0.3-py3-none-any.whl" "dashscope.acli.sdk.create_agent"
```

[PyPI · 2.0.2 · 2026-10-27](https://pypi.org/project/dashscope/2.0.2/#files) · [PyPI · 2.0.3 · 2026-10-30](https://pypi.org/project/dashscope/2.0.3/#files)

## A regression check for your project

Take a working 2.0.2 call to `create_agent` and repeat it on 2.0.3 with the same arguments. Then pass `oneshot` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.0.3.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `oneshot` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `create_agent` use when you omit `oneshot` in 2.0.3? Which observable result would you compare with 2.0.2?
