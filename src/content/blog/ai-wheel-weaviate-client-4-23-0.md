---
title: "weaviate-client 4.23.0 · GenerativeConfig.deepseek appears in the wheel"
description: "A comparison of weaviate-client 4.22.0 and 4.23.0 locates a change at GenerativeConfig.deepseek. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-08-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-13", "source": "https://pypi.org/project/weaviate-client/4.23.0/#files", "publisher": "weaviate-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "逐项比对 weaviate-client 4.22.0 与 4.23.0 的 Python 源文件，本次记录定位到 GenerativeConfig.deepseek。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 4.22.0 with 4.23.0

The inspected source contains a definition for `weaviate.collections.classes.generative.GenerativeConfig.deepseek` in 4.23.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `base_url`, `model`, `temperature`, `max_tokens`, `frequency_penalty`, `presence_penalty`, `top_p`, `stop`

## Inspect both wheels

The comparison uses `weaviate_client-4.22.0-py3-none-any.whl` and `weaviate_client-4.23.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "weaviate_client-4.22.0-py3-none-any.whl" "weaviate.collections.classes.generative.GenerativeConfig.deepseek"
python inspect_ai_wheel.py "weaviate_client-4.23.0-py3-none-any.whl" "weaviate.collections.classes.generative.GenerativeConfig.deepseek"
```

[PyPI · 4.22.0 · 2026-06-18](https://pypi.org/project/weaviate-client/4.22.0/#files) · [PyPI · 4.23.0 · 2026-08-13](https://pypi.org/project/weaviate-client/4.23.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `deepseek`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would look up references to `deepseek` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 4.22.0 and 4.23.0, where should it check whether `deepseek` is available?
