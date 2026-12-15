---
title: "datasets 4.5.0 · lance.resolve_dataset_uris appears in the wheel"
description: "Same address, but only the newer wheel answers the door. datasets 4.5.0 defines lance.resolve_dataset_uris. The same path in 4.4.2 has no matching definition."
pubDate: 2026-01-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-14", "source": "https://pypi.org/project/datasets/4.5.0/#files", "publisher": "datasets · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "同一个门牌，翻到新版才有人应门。datasets 4.4.2 → 4.5.0，新版源码里找到了 lance.resolve_dataset_uris，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 4.4.2 with 4.5.0

The inspected source contains a definition for `datasets.packaged_modules.lance.lance.resolve_dataset_uris` in 4.5.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `files`

Parameters with no declared default include `files`.

## Inspect both wheels

The comparison uses `datasets-4.4.2-py3-none-any.whl` and `datasets-4.5.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "datasets-4.4.2-py3-none-any.whl" "datasets.packaged_modules.lance.lance.resolve_dataset_uris"
python inspect_ai_wheel.py "datasets-4.5.0-py3-none-any.whl" "datasets.packaged_modules.lance.lance.resolve_dataset_uris"
```

[PyPI · 4.4.2 · 2025-12-19](https://pypi.org/project/datasets/4.4.2/#files) · [PyPI · 4.5.0 · 2026-01-14](https://pypi.org/project/datasets/4.5.0/#files)

[This month in AI](/ai/month/2026-01/)

## Reflections

The 4.5.0 source contains a synchronous definition for `datasets.packaged_modules.lance.lance.resolve_dataset_uris`. The scan found none at that path in 4.4.2. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 4.4.2 and 4.5.0, where should it check whether `resolve_dataset_uris` is available?
