---
title: "docling 2.82.0 · ManagedPdfiumPageBackend.unload appears in the wheel"
description: "A comparison of docling 2.81.0 and 2.82.0 locates a change at ManagedPdfiumPageBackend.unload. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-03-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-25", "source": "https://pypi.org/project/docling/2.82.0/#files", "publisher": "docling · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "逐项比对 docling 2.81.0 与 2.82.0 的 Python 源文件，本次记录定位到 ManagedPdfiumPageBackend.unload。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 2.81.0 with 2.82.0

The inspected source contains a definition for `docling.backend.managed_pdfium_backend.ManagedPdfiumPageBackend.unload` in 2.82.0. The corresponding path in the other wheel has no matching definition.

The definition declares no named argument beyond the instance or class.

## Inspect both wheels

The comparison uses `docling-2.81.0-py3-none-any.whl` and `docling-2.82.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "docling-2.81.0-py3-none-any.whl" "docling.backend.managed_pdfium_backend.ManagedPdfiumPageBackend.unload"
python inspect_ai_wheel.py "docling-2.82.0-py3-none-any.whl" "docling.backend.managed_pdfium_backend.ManagedPdfiumPageBackend.unload"
```

[PyPI · 2.81.0 · 2026-03-20](https://pypi.org/project/docling/2.81.0/#files) · [PyPI · 2.82.0 · 2026-03-25](https://pypi.org/project/docling/2.82.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `unload`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would look up references to `unload` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 2.81.0 and 2.82.0, where should it check whether `unload` is available?
