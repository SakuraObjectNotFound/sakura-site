---
title: "openai 2.32.0 · Responses.connect adds the named parameter on_reconnecting"
description: "Comparing the 2.31.0 and 2.32.0 Python distributions reveals a change to Responses.connect. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-15", "source": "https://pypi.org/project/openai/2.32.0/#files", "publisher": "openai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 openai 的 2.31.0 和 2.32.0 两份 Python 发行文件，Responses.connect 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.31.0 with 2.32.0

Compare the signature of `openai.resources.responses.responses.Responses.connect` in 2.31.0 and 2.32.0. Start with the arguments your application passes by name.

- New named parameters · `on_reconnecting`, `max_retries`, `initial_delay`, `max_delay`, `max_queue_size`

## Inspect both wheels

The comparison uses `openai-2.31.0-py3-none-any.whl` and `openai-2.32.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openai-2.31.0-py3-none-any.whl" "openai.resources.responses.responses.Responses.connect"
python inspect_ai_wheel.py "openai-2.32.0-py3-none-any.whl" "openai.resources.responses.responses.Responses.connect"
```

[PyPI · 2.31.0 · 2026-04-08](https://pypi.org/project/openai/2.31.0/#files) · [PyPI · 2.32.0 · 2026-04-15](https://pypi.org/project/openai/2.32.0/#files)

## A regression check for your project

Take a working 2.31.0 call to `connect` and repeat it on 2.32.0 with the same arguments. Then pass `on_reconnecting` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.32.0.

[This month in AI](/ai/month/2026-04/)

## Reflections

`openai.resources.responses.responses.Responses.connect` gained `on_reconnecting` with a default in 2.32.0. I would first replay the call used in 2.31.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `openai.resources.responses.responses.Responses.connect`? What test would tell you whether it still controls `on_reconnecting` after the move from 2.31.0 to 2.32.0?
