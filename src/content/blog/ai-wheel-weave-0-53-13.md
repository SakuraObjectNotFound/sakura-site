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
updatedDate: 2026-12-12
---

## Comparing 0.53.12 with 0.53.13

Compare the signature of `weave.trace_server_bindings.http_utils.process_batch_with_retry` in 0.53.12 and 0.53.13. Start with the arguments your application passes by name.

- New named parameters · `split_invalid`

## Inspect both wheels

The comparison uses `weave-0.53.12-py3-none-any.whl` and `weave-0.53.13-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "weave-0.53.12-py3-none-any.whl" "weave.trace_server_bindings.http_utils.process_batch_with_retry"
python inspect_ai_wheel.py "weave-0.53.13-py3-none-any.whl" "weave.trace_server_bindings.http_utils.process_batch_with_retry"
```

[PyPI · 0.53.12 · 2026-10-09](https://pypi.org/project/weave/0.53.12/#files) · [PyPI · 0.53.13 · 2026-10-22](https://pypi.org/project/weave/0.53.13/#files)

## A regression check for your project

Take a working 0.53.12 call to `process_batch_with_retry` and repeat it on 0.53.13 with the same arguments. Then pass `split_invalid` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.53.13.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `split_invalid` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `process_batch_with_retry` use when you omit `split_invalid` in 0.53.13? Which observable result would you compare with 0.53.12?
