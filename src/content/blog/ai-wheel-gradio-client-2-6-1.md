---
title: "gradio-client 2.6.1 · utils.stream_sse_v1plus adds the named parameter pending_lock"
description: "Comparing the 2.6.0 and 2.6.1 Python distributions reveals a change to utils.stream_sse_v1plus. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-24", "source": "https://pypi.org/project/gradio-client/2.6.1/#files", "publisher": "gradio-client · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 gradio-client 的 2.6.0 和 2.6.1 两份 Python 发行文件，utils.stream_sse_v1plus 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.6.0 with 2.6.1

Compare the signature of `gradio_client.utils.stream_sse_v1plus` in 2.6.0 and 2.6.1. Start with the arguments your application passes by name.

- New named parameters · `pending_lock`
- New names without a default · `pending_lock`

## Inspect both wheels

The comparison uses `gradio_client-2.6.0-py3-none-any.whl` and `gradio_client-2.6.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "gradio_client-2.6.0-py3-none-any.whl" "gradio_client.utils.stream_sse_v1plus"
python inspect_ai_wheel.py "gradio_client-2.6.1-py3-none-any.whl" "gradio_client.utils.stream_sse_v1plus"
```

[PyPI · 2.6.0 · 2026-07-29](https://pypi.org/project/gradio-client/2.6.0/#files) · [PyPI · 2.6.1 · 2026-08-24](https://pypi.org/project/gradio-client/2.6.1/#files)

## A regression check for your project

Find a call to `stream_sse_v1plus` in your tests that worked with 2.6.0. Bind its arguments against the 2.6.1 signature. Record where `pending_lock` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `pending_lock` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `pending_lock`? What should happen if it reaches `stream_sse_v1plus` without that value?
