---
title: "datasets 5.0.1 · xPath.is_dir appears in the wheel"
description: "A comparison of datasets 5.0.0 and 5.0.1 locates a change at xPath.is_dir. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-07-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-28", "source": "https://pypi.org/project/datasets/5.0.1/#files", "publisher": "datasets · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "逐项比对 datasets 5.0.0 与 5.0.1 的 Python 源文件，本次记录定位到 xPath.is_dir。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 5.0.0 with 5.0.1

The inspected source contains a definition for `datasets.utils.file_utils.xPath.is_dir` in 5.0.1. The corresponding path in the other wheel has no matching definition.

Named parameters: `download_config`

## Inspect both wheels

The comparison uses `datasets-5.0.0-py3-none-any.whl` and `datasets-5.0.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "datasets-5.0.0-py3-none-any.whl" "datasets.utils.file_utils.xPath.is_dir"
python inspect_ai_wheel.py "datasets-5.0.1-py3-none-any.whl" "datasets.utils.file_utils.xPath.is_dir"
```

[PyPI · 5.0.0 · 2026-06-05](https://pypi.org/project/datasets/5.0.0/#files) · [PyPI · 5.0.1 · 2026-07-28](https://pypi.org/project/datasets/5.0.1/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `is_dir`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would look up references to `is_dir` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 5.0.0 and 5.0.1, where should it check whether `is_dir` is available?
