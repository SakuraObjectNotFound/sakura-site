---
title: "gradio-client 2.6.0 · snippet.generate_js_snippet adds the named parameter oauth_token"
description: "It’s on the nameplate now. Did your old code ever pass it? gradio-client 2.6.0 adds oauth_token to the named parameters of snippet.generate_js_snippet compared with 2.5.0."
pubDate: 2026-07-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-29", "source": "https://pypi.org/project/gradio-client/2.6.0/#files", "publisher": "gradio-client · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "新版把名字写在明处了，旧代码传过它吗？gradio-client 2.5.0 → 2.6.0，snippet.generate_js_snippet 新增显式参数 oauth_token。"
updatedDate: 2026-12-12
---

## Comparing 2.5.0 with 2.6.0

Compare the signature of `gradio_client.snippet.generate_js_snippet` in 2.5.0 and 2.6.0. Start with the arguments your application passes by name.

- New named parameters · `oauth_token`

## Inspect both wheels

The comparison uses `gradio_client-2.5.0-py3-none-any.whl` and `gradio_client-2.6.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "gradio_client-2.5.0-py3-none-any.whl" "gradio_client.snippet.generate_js_snippet"
python inspect_ai_wheel.py "gradio_client-2.6.0-py3-none-any.whl" "gradio_client.snippet.generate_js_snippet"
```

[PyPI · 2.5.0 · 2026-04-20](https://pypi.org/project/gradio-client/2.5.0/#files) · [PyPI · 2.6.0 · 2026-07-29](https://pypi.org/project/gradio-client/2.6.0/#files)

## A regression check for your project

Take a working 2.5.0 call to `generate_js_snippet` and repeat it on 2.6.0 with the same arguments. Then pass `oauth_token` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.6.0.

[This month in AI](/ai/month/2026-07/)

## Reflections

`gradio_client.snippet.generate_js_snippet` gained `oauth_token` with a default in 2.6.0. I would first replay the call used in 2.5.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `generate_js_snippet` use when you omit `oauth_token` in 2.6.0? Which observable result would you compare with 2.5.0?
