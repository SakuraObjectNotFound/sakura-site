---
title: "gradio-client 2.2.0 · snippet.generate_js_snippet appears in the wheel"
description: "A comparison of gradio-client 2.1.0 and 2.2.0 locates a change at snippet.generate_js_snippet. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-02-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-26", "source": "https://pypi.org/project/gradio-client/2.2.0/#files", "publisher": "gradio-client · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "逐项比对 gradio-client 2.1.0 与 2.2.0 的 Python 源文件，本次记录定位到 snippet.generate_js_snippet。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 2.1.0 with 2.2.0

The inspected source contains a definition for `gradio_client.snippet.generate_js_snippet` in 2.2.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `api_name`, `params`, `src`

Parameters with no declared default include `api_name`, `params`, `src`.

## Inspect both wheels

The comparison uses `gradio_client-2.1.0-py3-none-any.whl` and `gradio_client-2.2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "gradio_client-2.1.0-py3-none-any.whl" "gradio_client.snippet.generate_js_snippet"
python inspect_ai_wheel.py "gradio_client-2.2.0-py3-none-any.whl" "gradio_client.snippet.generate_js_snippet"
```

[PyPI · 2.1.0 · 2026-02-17](https://pypi.org/project/gradio-client/2.1.0/#files) · [PyPI · 2.2.0 · 2026-02-26](https://pypi.org/project/gradio-client/2.2.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `generate_js_snippet`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would look up references to `generate_js_snippet` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 2.1.0 and 2.2.0, where should it check whether `generate_js_snippet` is available?
