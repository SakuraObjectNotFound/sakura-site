---
title: "gradio-client 2.6.0 · snippet.generate_js_snippet adds the named parameter oauth_token"
description: "Comparing the 2.5.0 and 2.6.0 Python distributions reveals a change to snippet.generate_js_snippet. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-29", "source": "https://pypi.org/project/gradio-client/2.6.0/#files", "publisher": "gradio-client · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 gradio-client 的 2.5.0 和 2.6.0 两份 Python 发行文件，snippet.generate_js_snippet 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.5.0 with 2.6.0

Compare the signature of `gradio_client.snippet.generate_js_snippet` in 2.5.0 and 2.6.0. Start with the arguments your application passes by name.

- New named parameters · `oauth_token`

## Inspect both wheels

The comparison uses `gradio_client-2.5.0-py3-none-any.whl` and `gradio_client-2.6.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "gradio_client-2.5.0-py3-none-any.whl" "gradio_client.snippet.generate_js_snippet"
python inspect_ai_wheel.py "gradio_client-2.6.0-py3-none-any.whl" "gradio_client.snippet.generate_js_snippet"
```

[PyPI · 2.5.0 · 2026-04-20](https://pypi.org/project/gradio-client/2.5.0/#files) · [PyPI · 2.6.0 · 2026-07-29](https://pypi.org/project/gradio-client/2.6.0/#files)

## A regression check for your project

Take a working 2.5.0 call to `generate_js_snippet` and repeat it on 2.6.0 with the same arguments. Then pass `oauth_token` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.6.0.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `oauth_token` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `generate_js_snippet` use when you omit `oauth_token` in 2.6.0? Which observable result would you compare with 2.5.0?
