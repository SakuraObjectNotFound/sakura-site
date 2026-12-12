---
title: "docling-core 2.104.0 · common.is_safe_hyperlink appears in the wheel"
description: "A comparison of docling-core 2.103.1 and 2.104.0 locates a change at common.is_safe_hyperlink. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-10-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-22", "source": "https://pypi.org/project/docling-core/2.104.0/#files", "publisher": "docling-core · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "逐项比对 docling-core 2.103.1 与 2.104.0 的 Python 源文件，本次记录定位到 common.is_safe_hyperlink。可以用两份原始 wheel 核对定义的位置与参数。"
---

## What changed in the distributions

The inspected source contains a definition for `docling_core.transforms.serializer.common.is_safe_hyperlink` in 2.104.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `uri`

Parameters with no declared default include `uri`.

## How to check the evidence

The comparison uses `docling_core-2.103.1-py3-none-any.whl` and `docling_core-2.104.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "docling_core-2.103.1-py3-none-any.whl" "docling_core.transforms.serializer.common.is_safe_hyperlink"
python inspect_ai_wheel.py "docling_core-2.104.0-py3-none-any.whl" "docling_core.transforms.serializer.common.is_safe_hyperlink"
```

[PyPI · 2.103.1 · 2026-10-20](https://pypi.org/project/docling-core/2.103.1/#files) · [PyPI · 2.104.0 · 2026-10-22](https://pypi.org/project/docling-core/2.104.0/#files)

## A regression exercise for the application

Use a tiny file with an empty field. Keep the original bytes and parsed values, then write the record out and read it back.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would look up references to `is_safe_hyperlink` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

At which step could an empty string, a missing field and an explicit null become indistinguishable?
