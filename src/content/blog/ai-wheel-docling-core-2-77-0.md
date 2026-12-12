---
title: "docling-core 2.77.0 · BaseMeta.has_content appears in the wheel"
description: "A comparison of docling-core 2.76.0 and 2.77.0 locates a change at BaseMeta.has_content. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-05-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-19", "source": "https://pypi.org/project/docling-core/2.77.0/#files", "publisher": "docling-core · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "逐项比对 docling-core 2.76.0 与 2.77.0 的 Python 源文件，本次记录定位到 BaseMeta.has_content。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 2.76.0 with 2.77.0

The inspected source contains a definition for `docling_core.types.doc.document.BaseMeta.has_content` in 2.77.0. The corresponding path in the other wheel has no matching definition.

The definition declares no named argument beyond the instance or class.

## Inspect both wheels

The comparison uses `docling_core-2.76.0-py3-none-any.whl` and `docling_core-2.77.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "docling_core-2.76.0-py3-none-any.whl" "docling_core.types.doc.document.BaseMeta.has_content"
python inspect_ai_wheel.py "docling_core-2.77.0-py3-none-any.whl" "docling_core.types.doc.document.BaseMeta.has_content"
```

[PyPI · 2.76.0 · 2026-05-18](https://pypi.org/project/docling-core/2.76.0/#files) · [PyPI · 2.77.0 · 2026-05-19](https://pypi.org/project/docling-core/2.77.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `has_content`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would look up references to `has_content` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 2.76.0 and 2.77.0, where should it check whether `has_content` is available?
