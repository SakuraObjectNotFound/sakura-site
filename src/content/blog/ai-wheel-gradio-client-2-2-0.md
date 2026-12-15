---
title: "gradio-client 2.2.0 · snippet.generate_js_snippet appears in the wheel"
description: "Two roll calls at the same path. Only the new release answers. gradio-client 2.2.0 defines snippet.generate_js_snippet. The same path in 2.1.0 has no matching definition."
pubDate: 2026-02-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-26", "source": "https://pypi.org/project/gradio-client/2.2.0/#files", "publisher": "gradio-client · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "同一路径两次点名，只有新版答了到。gradio-client 2.1.0 → 2.2.0，新版源码里找到了 snippet.generate_js_snippet，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 2.1.0 with 2.2.0

The inspected source contains a definition for `gradio_client.snippet.generate_js_snippet` in 2.2.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `api_name`, `params`, `src`

Parameters with no declared default include `api_name`, `params`, `src`.

## Inspect both wheels

The comparison uses `gradio_client-2.1.0-py3-none-any.whl` and `gradio_client-2.2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "gradio_client-2.1.0-py3-none-any.whl" "gradio_client.snippet.generate_js_snippet"
python inspect_ai_wheel.py "gradio_client-2.2.0-py3-none-any.whl" "gradio_client.snippet.generate_js_snippet"
```

[PyPI · 2.1.0 · 2026-02-17](https://pypi.org/project/gradio-client/2.1.0/#files) · [PyPI · 2.2.0 · 2026-02-26](https://pypi.org/project/gradio-client/2.2.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `generate_js_snippet`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-02/)

## Reflections

The 2.2.0 source contains a synchronous definition for `gradio_client.snippet.generate_js_snippet`. The scan found none at that path in 2.1.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 2.1.0 and 2.2.0, where should it check whether `generate_js_snippet` is available?
