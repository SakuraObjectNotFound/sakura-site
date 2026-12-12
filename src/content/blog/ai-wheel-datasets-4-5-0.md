---
title: "datasets 4.5.0 · lance.resolve_dataset_uris appears in the wheel"
description: "A comparison of datasets 4.4.2 and 4.5.0 locates a change at lance.resolve_dataset_uris. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-01-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-14", "source": "https://pypi.org/project/datasets/4.5.0/#files", "publisher": "datasets · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "逐项比对 datasets 4.4.2 与 4.5.0 的 Python 源文件，本次记录定位到 lance.resolve_dataset_uris。可以用两份原始 wheel 核对定义的位置与参数。"
---

## What changed in the distributions

The inspected source contains a definition for `datasets.packaged_modules.lance.lance.resolve_dataset_uris` in 4.5.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `files`

Parameters with no declared default include `files`.

## How to check the evidence

The comparison uses `datasets-4.4.2-py3-none-any.whl` and `datasets-4.5.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "datasets-4.4.2-py3-none-any.whl" "datasets.packaged_modules.lance.lance.resolve_dataset_uris"
python inspect_ai_wheel.py "datasets-4.5.0-py3-none-any.whl" "datasets.packaged_modules.lance.lance.resolve_dataset_uris"
```

[PyPI · 4.4.2 · 2025-12-19](https://pypi.org/project/datasets/4.4.2/#files) · [PyPI · 4.5.0 · 2026-01-14](https://pypi.org/project/datasets/4.5.0/#files)

[This month in AI](/ai/month/2026-01/)

## Reflections

I would look up references to `resolve_dataset_uris` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to lance.resolve_dataset_uris before release?
