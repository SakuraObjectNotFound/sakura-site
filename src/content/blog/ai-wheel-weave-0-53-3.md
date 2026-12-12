---
title: "weave 0.53.3 · WeaveClient.add_cost adds the named parameter cache_read_input_token_cost"
description: "Comparing the 0.53.2 and 0.53.3 Python distributions reveals a change to WeaveClient.add_cost. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-27", "source": "https://pypi.org/project/weave/0.53.3/#files", "publisher": "weave · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 weave 的 0.53.2 和 0.53.3 两份 Python 发行文件，WeaveClient.add_cost 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.53.2 with 0.53.3

Compare the signature of `weave.trace.weave_client.WeaveClient.add_cost` in 0.53.2 and 0.53.3. Start with the arguments your application passes by name.

- New named parameters · `cache_read_input_token_cost`, `cache_creation_input_token_cost`

## Inspect both wheels

The comparison uses `weave-0.53.2-py3-none-any.whl` and `weave-0.53.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "weave-0.53.2-py3-none-any.whl" "weave.trace.weave_client.WeaveClient.add_cost"
python inspect_ai_wheel.py "weave-0.53.3-py3-none-any.whl" "weave.trace.weave_client.WeaveClient.add_cost"
```

[PyPI · 0.53.2 · 2026-07-16](https://pypi.org/project/weave/0.53.2/#files) · [PyPI · 0.53.3 · 2026-07-27](https://pypi.org/project/weave/0.53.3/#files)

## A regression check for your project

Take a working 0.53.2 call to `add_cost` and repeat it on 0.53.3 with the same arguments. Then pass `cache_read_input_token_cost` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.53.3.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `cache_read_input_token_cost` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `add_cost` use when you omit `cache_read_input_token_cost` in 0.53.3? Which observable result would you compare with 0.53.2?
