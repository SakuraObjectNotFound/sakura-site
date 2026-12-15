---
title: "docling 2.82.0 · ManagedPdfiumPageBackend.unload appears in the wheel"
description: "Check the address before putting this name on speed dial. docling 2.82.0 defines ManagedPdfiumPageBackend.unload. The same path in 2.81.0 has no matching definition."
pubDate: 2026-03-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-25", "source": "https://pypi.org/project/docling/2.82.0/#files", "publisher": "docling · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "先认门牌，再决定要不要把它写进调用代码。docling 2.81.0 → 2.82.0，新版源码里找到了 ManagedPdfiumPageBackend.unload，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 2.81.0 with 2.82.0

The inspected source contains a definition for `docling.backend.managed_pdfium_backend.ManagedPdfiumPageBackend.unload` in 2.82.0. The corresponding path in the other wheel has no matching definition.

The definition declares no named argument beyond the instance or class.

## Inspect both wheels

The comparison uses `docling-2.81.0-py3-none-any.whl` and `docling-2.82.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "docling-2.81.0-py3-none-any.whl" "docling.backend.managed_pdfium_backend.ManagedPdfiumPageBackend.unload"
python inspect_ai_wheel.py "docling-2.82.0-py3-none-any.whl" "docling.backend.managed_pdfium_backend.ManagedPdfiumPageBackend.unload"
```

[PyPI · 2.81.0 · 2026-03-20](https://pypi.org/project/docling/2.81.0/#files) · [PyPI · 2.82.0 · 2026-03-25](https://pypi.org/project/docling/2.82.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `unload`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-03/)

## Reflections

The 2.82.0 source contains a synchronous definition for `docling.backend.managed_pdfium_backend.ManagedPdfiumPageBackend.unload`. The scan found none at that path in 2.81.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 2.81.0 and 2.82.0, where should it check whether `unload` is available?
