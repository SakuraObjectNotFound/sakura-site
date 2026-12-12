---
title: "weave 0.53.13 · http_utils.process_batch_with_retry adds the named parameter split_invalid"
description: "Comparing the 0.53.12 and 0.53.13 Python distributions reveals a change to http_utils.process_batch_with_retry. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-22", "source": "https://pypi.org/project/weave/0.53.13/#files", "publisher": "weave · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 weave 的 0.53.12 和 0.53.13 两份 Python 发行文件，http_utils.process_batch_with_retry 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `weave.trace_server_bindings.http_utils.process_batch_with_retry` shows the following differences.

- New named parameters · `split_invalid`

## How to check the evidence

The comparison uses `weave-0.53.12-py3-none-any.whl` and `weave-0.53.13-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "weave-0.53.12-py3-none-any.whl" "weave.trace_server_bindings.http_utils.process_batch_with_retry"
python inspect_ai_wheel.py "weave-0.53.13-py3-none-any.whl" "weave.trace_server_bindings.http_utils.process_batch_with_retry"
```

[PyPI · 0.53.12 · 2026-10-09](https://pypi.org/project/weave/0.53.12/#files) · [PyPI · 0.53.13 · 2026-10-22](https://pypi.org/project/weave/0.53.13/#files)

## A regression exercise for the application

Fix a small batch and a seed. Save input order and the first output, then check the order before comparing repeated runs.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `split_invalid` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

How would you verify ordering when both versions receive the same records?
