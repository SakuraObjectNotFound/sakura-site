---
title: "docling-core 2.77.0 · BaseMeta.has_content appears in the wheel"
description: "Spot the difference in two wheels. This time it’s a whole definition. docling-core 2.77.0 defines BaseMeta.has_content. The same path in 2.76.0 has no matching definition."
pubDate: 2026-05-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-19", "source": "https://pypi.org/project/docling-core/2.77.0/#files", "publisher": "docling-core · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "两份源码玩找不同，这回多了一整段定义。docling-core 2.76.0 → 2.77.0，新版源码里找到了 BaseMeta.has_content，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 2.76.0 with 2.77.0

The inspected source contains a definition for `docling_core.types.doc.document.BaseMeta.has_content` in 2.77.0. The corresponding path in the other wheel has no matching definition.

The definition declares no named argument beyond the instance or class.

## Inspect both wheels

The comparison uses `docling_core-2.76.0-py3-none-any.whl` and `docling_core-2.77.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "docling_core-2.76.0-py3-none-any.whl" "docling_core.types.doc.document.BaseMeta.has_content"
python inspect_ai_wheel.py "docling_core-2.77.0-py3-none-any.whl" "docling_core.types.doc.document.BaseMeta.has_content"
```

[PyPI · 2.76.0 · 2026-05-18](https://pypi.org/project/docling-core/2.76.0/#files) · [PyPI · 2.77.0 · 2026-05-19](https://pypi.org/project/docling-core/2.77.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `has_content`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-05/)

## Reflections

The 2.77.0 source contains a synchronous definition for `docling_core.types.doc.document.BaseMeta.has_content`. The scan found none at that path in 2.76.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 2.76.0 and 2.77.0, where should it check whether `has_content` is available?
