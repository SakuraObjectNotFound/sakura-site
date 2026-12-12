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
updatedDate: 2026-12-12
---

## Comparing 0.2.2 with 0.2.3

Compare the signature of `zai.api_resource.chat.completions.Completions.create` in 0.2.2 and 0.2.3. Start with the arguments your application passes by name.

- New named parameters · `reasoning_effort`

## Inspect both wheels

The comparison uses `zai_sdk-0.2.2-py3-none-any.whl` and `zai_sdk-0.2.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "zai_sdk-0.2.2-py3-none-any.whl" "zai.api_resource.chat.completions.Completions.create"
python inspect_ai_wheel.py "zai_sdk-0.2.3-py3-none-any.whl" "zai.api_resource.chat.completions.Completions.create"
```

[PyPI · 0.2.2 · 2026-02-02](https://pypi.org/project/zai-sdk/0.2.2/#files) · [PyPI · 0.2.3 · 2026-06-16](https://pypi.org/project/zai-sdk/0.2.3/#files)

## A regression check for your project

Take a working 0.2.2 call to `create` and repeat it on 0.2.3 with the same arguments. Then pass `reasoning_effort` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.2.3.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `reasoning_effort` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `create` use when you omit `reasoning_effort` in 0.2.3? Which observable result would you compare with 0.2.2?
