---
title: "anthropic 0.105.0 · AsyncWork.worker adds the named parameter max_file_bytes"
description: "Comparing the 0.104.1 and 0.105.0 Python distributions reveals a change to AsyncWork.worker. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-28", "source": "https://pypi.org/project/anthropic/0.105.0/#files", "publisher": "anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 anthropic 的 0.104.1 和 0.105.0 两份 Python 发行文件，AsyncWork.worker 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.104.1 with 0.105.0

Compare the signature of `anthropic.resources.beta.environments.work.AsyncWork.worker` in 0.104.1 and 0.105.0. Start with the arguments your application passes by name.

- New named parameters · `max_file_bytes`

## Inspect both wheels

The comparison uses `anthropic-0.104.1-py3-none-any.whl` and `anthropic-0.105.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "anthropic-0.104.1-py3-none-any.whl" "anthropic.resources.beta.environments.work.AsyncWork.worker"
python inspect_ai_wheel.py "anthropic-0.105.0-py3-none-any.whl" "anthropic.resources.beta.environments.work.AsyncWork.worker"
```

[PyPI · 0.104.1 · 2026-05-22](https://pypi.org/project/anthropic/0.104.1/#files) · [PyPI · 0.105.0 · 2026-05-28](https://pypi.org/project/anthropic/0.105.0/#files)

[This month in AI](/ai/month/2026-05/)

## Reflections

I would record whether the caller supplies `max_file_bytes` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `worker` use when you omit `max_file_bytes` in 0.105.0? Which observable result would you compare with 0.104.1?
