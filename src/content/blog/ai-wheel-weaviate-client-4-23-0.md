---
title: "weaviate-client 4.23.0 · GenerativeConfig.deepseek appears in the wheel"
description: "Check the address before putting this name on speed dial. weaviate-client 4.23.0 defines GenerativeConfig.deepseek. The same path in 4.22.0 has no matching definition."
pubDate: 2026-08-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-13", "source": "https://pypi.org/project/weaviate-client/4.23.0/#files", "publisher": "weaviate-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "先认门牌，再决定要不要把它写进调用代码。weaviate-client 4.22.0 → 4.23.0，新版源码里找到了 GenerativeConfig.deepseek，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 4.22.0 with 4.23.0

The inspected source contains a definition for `weaviate.collections.classes.generative.GenerativeConfig.deepseek` in 4.23.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `base_url`, `model`, `temperature`, `max_tokens`, `frequency_penalty`, `presence_penalty`, `top_p`, `stop`

## Inspect both wheels

The comparison uses `weaviate_client-4.22.0-py3-none-any.whl` and `weaviate_client-4.23.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "weaviate_client-4.22.0-py3-none-any.whl" "weaviate.collections.classes.generative.GenerativeConfig.deepseek"
python inspect_ai_wheel.py "weaviate_client-4.23.0-py3-none-any.whl" "weaviate.collections.classes.generative.GenerativeConfig.deepseek"
```

[PyPI · 4.22.0 · 2026-06-18](https://pypi.org/project/weaviate-client/4.22.0/#files) · [PyPI · 4.23.0 · 2026-08-13](https://pypi.org/project/weaviate-client/4.23.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `deepseek`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-08/)

## Reflections

The 4.23.0 source contains a synchronous definition for `weaviate.collections.classes.generative.GenerativeConfig.deepseek`. The scan found none at that path in 4.22.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 4.22.0 and 4.23.0, where should it check whether `deepseek` is available?
